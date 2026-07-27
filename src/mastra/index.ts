import { Mastra } from '@mastra/core';
import { getPortfolioAgent } from './agents/portfolio-agent';

let _mastra: Mastra | undefined;

export function getMastra(): Mastra {
  if (!_mastra) {
    _mastra = new Mastra({
      agents: { 'portfolio-agent': getPortfolioAgent() },
    });
  }
  return _mastra;
}
