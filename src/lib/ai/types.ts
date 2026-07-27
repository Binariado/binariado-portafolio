import type { UIMessage } from 'ai';

export interface PortfolioMessageMetadata {
  isCommand?: boolean;
  isCommandResponse?: boolean;
  interrupted?: boolean;
}

export type PortfolioUIMessage = UIMessage<PortfolioMessageMetadata>;
