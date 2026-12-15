import {
  ingredientsNamedInQuestion,
  readAssistantSlug,
  retrieveIngredientNames,
  retrieveIngredientsByIds,
  retrieveProductIngredients,
  retrieveProductRecord,
} from './assistantRetrieval.js';

export const ASSISTANT_LIMITS = {
  maxQuestionLength: 2000,
  maxTurns: 6,
  maxTurnLength: 1000,
  maxNamedIngredients: 8,
};

function storedOrUnknown(value) {
  if (value == null || String(value).trim() === '') {
    return { value: null, availability: 'unknown' };
  }
  return { value, availability: 'stored' };
}

function brandField(value, label) {
  const field = storedOrUnknown(value);
  return {
    ...field,
    label,
    independentlyEstablished: false,
  };
}

function researchField(value) {
  const field = storedOrUnknown(value);
  if (field.availability === 'unknown') {
    return {
      ...field,
      evidenceLevel: 'unknown',
      appliesToFinishedProduct: false,
    };
  }
  return {
    ...field,
    evidenceLevel: 'ingredient_level',
    appliesToFinishedProduct: false,
  };
}

function animalField(value) {
  const status = value === 'yes' || value === 'no' ? value : 'unknown';
  return {
    value: status,
    availability: status === 'unknown' ? 'unknown' : 'stored',
    inferredFromName: false,
  };
}

function limitTurns(turns) {
  const list = Array.isArray(turns) ? turns.filter((turn) => turn && typeof turn === 'object') : [];
  const kept = list.slice(-ASSISTANT_LIMITS.maxTurns);
  return {
    turnsTruncated: list.length > kept.length,
    turns: kept.map((turn) => {
      const role = turn.role === 'assistant' ? 'assistant' : 'user';
      const raw = typeof turn.text === 'string' ? turn.text : '';
      const truncated = raw.length > ASSISTANT_LIMITS.maxTurnLength;
      return {
        role,
        text: truncated ? raw.slice(0, ASSISTANT_LIMITS.maxTurnLength) : raw,
        truncated,
        untrusted: true,
        evidence: false,
      };
    }),
  };
}

export function sourceEvidenceIdentity(source) {
  return [
    normalizeSourceUrl(source?.sourceUrl),
    normalizeSourceText(source?.sourceType),
    normalizeSourceText(source?.sourceTitle),
    normalizeSourceText(source?.notes),
  ].join('\n');
}

function normalizeSourceText(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
}

function normalizeSourceUrl(value) {
  const text = String(value ?? '').trim();
  if (!text) {
    return '';
  }
  try {
    const url = new URL(text);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    return `${url.protocol.toLowerCase()}//${url.host.toLowerCase()}${path}${url.search}`;
  } catch {
    return text.replace(/\/+$/, '').toLowerCase();
  }
}

function labelIngredient(ingredient, { namedInQuestion, registry }) {
  const sources = ingredient.sources.map((source) => {
    const identity = sourceEvidenceIdentity(source);
    const existing = registry.byIdentity.get(identity);
    if (existing) {
      return existing;
    }
    const sourceId = `S${registry.next}`;
    registry.next += 1;
    const brandSource = source.sourceType === 'brand_product_page';
    const labeled = {
      sourceId,
      sourceRowId: source.sourceRowId,
      ingredientId: ingredient.id,
      inciName: ingredient.inciName,
      sourceTitle: source.sourceTitle,
      sourceUrl: source.sourceUrl,
      sourceType: source.sourceType,
      accessedAt: source.accessedAt,
      notes: source.notes,
      sourceRole: brandSource ? 'brand_product_page' : 'independent_research',
      evidenceLevel: brandSource ? 'product_page_presence' : 'ingredient_level',
      appliesToFinishedProduct: false,
    };
    registry.byIdentity.set(identity, labeled);
    registry.catalog.push(labeled);
    return labeled;
  });

  return {
    ingredient: {
      id: ingredient.id,
      displayOrder: ingredient.displayOrder,
      inciName: ingredient.inciName,
      commonName: storedOrUnknown(ingredient.commonName),
      onThisProduct: ingredient.onThisProduct,
      namedInQuestion,
      function: researchField(ingredient.function),
      plainLanguageExplanation: researchField(ingredient.plainLanguageExplanation),
      safetyInformation: researchField(ingredient.safetyInformation),
      animalDerivedStatus: animalField(ingredient.animalDerivedStatus),
      verificationStatus: {
        value: ingredient.verificationStatus,
        label:
          ingredient.verificationStatus === 'partially_verified'
            ? 'partially_verified'
            : ingredient.verificationStatus === 'verified'
              ? 'verified'
              : 'unverified',
        fullyVerified: ingredient.verificationStatus === 'verified',
      },
      evidenceLevel: 'ingredient_level',
      appliesToFinishedProduct: false,
      sources,
    },
    sources,
  };
}

export async function buildAssistantContext(input, db) {
  const slug = readAssistantSlug(input?.slug);
  if (!slug.ok) {
    return { ok: false, status: 'invalid', message: slug.message };
  }

  const questionText = typeof input?.question === 'string' ? input.question : '';
  if (questionText.length > ASSISTANT_LIMITS.maxQuestionLength) {
    return { ok: false, status: 'invalid', message: 'Question is too long' };
  }

  const product = await retrieveProductRecord(db, slug.value);
  if (!product) {
    return { ok: false, status: 'not_found', message: 'Product not found' };
  }

  const productIngredients = await retrieveProductIngredients(db, product);
  const names = await retrieveIngredientNames(db);
  const named = ingredientsNamedInQuestion(
    questionText,
    names,
    productIngredients.map((ingredient) => ingredient.id),
  );
  const namedLimited = named.slice(0, ASSISTANT_LIMITS.maxNamedIngredients);
  const namedRows = await retrieveIngredientsByIds(
    db,
    namedLimited.map((row) => row.id),
  );
  const namedIds = new Set(named.map((row) => row.id));

  const registry = { next: 1, byIdentity: new Map(), catalog: [] };
  const labeled = [];

  for (const ingredient of productIngredients) {
    const packed = labelIngredient(ingredient, {
      namedInQuestion: namedIds.has(ingredient.id) || containsStoredName(questionText, ingredient),
      registry,
    });
    labeled.push(packed.ingredient);
  }

  for (const ingredient of namedRows) {
    const packed = labelIngredient(ingredient, { namedInQuestion: true, registry });
    labeled.push(packed.ingredient);
  }
  const sourceCatalog = registry.catalog;

  const turns = limitTurns(input?.recentTurns);

  return {
    ok: true,
    question: {
      text: questionText,
      untrusted: true,
      evidence: false,
    },
    recentTurns: turns.turns,
    turnsTruncated: turns.turnsTruncated,
    namedIngredientLimitReached: named.length > namedLimited.length,
    evidence: {
      product: {
        id: product.id,
        name: product.name,
        slug: product.slug,
        category: product.category,
        productUrl: product.product_url,
        description: brandField(product.description, 'catalogue_record'),
        intendedBenefits: brandField(product.intended_benefits, 'brand_statement'),
        usageInstructions: brandField(product.usage_instructions, 'published_on_product_page'),
        precautions: brandField(product.precautions, 'published_on_product_page'),
      },
      ingredients: labeled,
    },
    sourceCatalog,
  };
}

function containsStoredName(question, ingredient) {
  return (
    ingredientsNamedInQuestion(
      question,
      [{ id: ingredient.id, inci_name: ingredient.inciName, common_name: ingredient.commonName }],
      [],
    ).length === 1
  );
}
