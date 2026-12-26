import modelWeights from "./classifierWeights.json";

export type ArchetypeType = "EXPLORER" | "RECRUITER" | "DESIGNER" | "ENGINEER";

export interface TelemetrySensors {
  cursorVelocity: number;      // px/s
  scrollDepth: number;         // 0 - 100%
  scrollVelocity: number;      // px/s
  dwellTime: number;           // seconds
  idleRatio: number;           // 0 - 100%
  hoverCount: {
    visual: number;
    tech: number;
    nav: number;
  };
}

export interface ClassificationResult {
  activeArchetype: ArchetypeType;
  probabilities: Record<ArchetypeType, number>;
  confidence: number;
  featureVector: number[];
  modelInfo: {
    type: string;
    version: string;
    accuracy: number;
    trainingSamples: number;
  };
}

/**
 * Predicts the visitor archetype using a trained multiclass Logistic Regression model (Softmax).
 * Standardizes the 9-dimensional sensory feature vector against trained empirical means and stds.
 */
export function predictArchetype(sensors: TelemetrySensors): ClassificationResult {
  const {
    cursorVelocity,
    scrollDepth,
    scrollVelocity,
    dwellTime,
    idleRatio,
    hoverCount,
  } = sensors;

  const totalHovers = Math.max(1, hoverCount.visual + hoverCount.tech + hoverCount.nav);
  const visualRatio = hoverCount.visual / totalHovers;
  const techRatio = hoverCount.tech / totalHovers;
  const navRatio = hoverCount.nav / totalHovers;
  const speedToDwell = scrollDepth / (dwellTime + 1);

  // Raw 9-dimensional sensory feature vector
  const rawFeatures = [
    cursorVelocity,
    scrollDepth,
    scrollVelocity,
    dwellTime,
    idleRatio,
    visualRatio,
    techRatio,
    navRatio,
    speedToDwell,
  ];

  // Standardize features using trained distribution parameters: z = (x - mean) / std
  const standardized = rawFeatures.map(
    (val, i) => (val - modelWeights.means[i]) / (modelWeights.stds[i] || 1)
  );

  // Compute linear logits: z_c = bias_c + dot(weights_c, standardized)
  const logits = modelWeights.classes.map((_, c) => {
    let dot = modelWeights.biases[c];
    for (let j = 0; j < standardized.length; j++) {
      dot += modelWeights.weights[c][j] * standardized[j];
    }
    return dot;
  });

  // Numerically stable softmax: P(c) = exp(z_c - max) / sum(exp(z_k - max))
  const maxLogit = Math.max(...logits);
  const exps = logits.map((l) => Math.exp(l - maxLogit));
  const sumExps = exps.reduce((a, b) => a + b, 0) || 1;
  const softmaxProbs = exps.map((e) => e / sumExps);

  // Round into integer percentage distribution ensuring 100% total
  const percentages: Record<ArchetypeType, number> = {
    EXPLORER: Math.round(softmaxProbs[0] * 100),
    RECRUITER: Math.round(softmaxProbs[1] * 100),
    DESIGNER: Math.round(softmaxProbs[2] * 100),
    ENGINEER: Math.round(softmaxProbs[3] * 100),
  };

  // Adjust any rounding drift so sum is exactly 100%
  const currentSum =
    percentages.EXPLORER +
    percentages.RECRUITER +
    percentages.DESIGNER +
    percentages.ENGINEER;
  const diff = 100 - currentSum;
  percentages.EXPLORER = Math.max(0, percentages.EXPLORER + diff);

  // Pick top archetype
  let bestArchetype: ArchetypeType = "EXPLORER";
  let maxScore = -1;
  const classes = modelWeights.classes as ArchetypeType[];

  classes.forEach((archetype) => {
    if (percentages[archetype] > maxScore) {
      maxScore = percentages[archetype];
      bestArchetype = archetype;
    }
  });

  return {
    activeArchetype: bestArchetype,
    probabilities: percentages,
    confidence: maxScore,
    featureVector: rawFeatures,
    modelInfo: {
      type: modelWeights.model_type,
      version: modelWeights.version,
      accuracy: modelWeights.accuracy_pct,
      trainingSamples: modelWeights.trained_samples,
    },
  };
}
