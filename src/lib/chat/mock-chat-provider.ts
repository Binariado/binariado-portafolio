import { ChatMessage, ChatOptions, ChatProvider } from './chat-types';
import { profileData } from '../portfolio/profile-data';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export class MockChatProvider implements ChatProvider {
  async sendMessage(
    messages: ChatMessage[],
    options?: ChatOptions
  ): Promise<string> {
    await delay(1000);
    const lastMessage =
      messages[messages.length - 1].content.toLowerCase();
    const lang = options?.language || 'en';

    if (lastMessage.includes('go') || lastMessage.includes('golang')) {
      return lang === 'es'
        ? 'He utilizado Go principalmente para desarrollar microservicios y servicios backend con alta concurrencia y rendimiento.'
        : 'I have used Go primarily to develop microservices and backend services requiring high concurrency and performance.';
    }

    if (
      lastMessage.includes('leadership') ||
      lastMessage.includes('liderazgo')
    ) {
      return lang === 'es'
        ? 'Tengo aproximadamente 3 años de experiencia liderando equipos técnicos, coordinando tareas, entregas, despliegues y comunicándome con clientes y otros equipos.'
        : 'I have about 3 years of experience leading technical teams, coordinating tasks, deliveries, deployments, and communicating with clients and other teams.';
    }

    if (lastMessage.includes('xylomarquet')) {
      return lang === 'es'
        ? 'Xylomarquet es una tienda online headless desarrollada con Next.js y TypeScript, integrada con WooCommerce. Incluye un chat conectado con un agente basado en un modelo LLM.'
        : 'Xylomarquet is a headless online store developed with Next.js and TypeScript, integrated with WooCommerce. It includes a chat connected to an LLM-based agent.';
    }

    if (lastMessage.includes('ekklo')) {
      return lang === 'es'
        ? 'EKKLO es un ecosistema tecnológico para iglesias. Incluye EKKLO OPS, una aplicación desarrollada con Tauri, React y Rust para gestionar servicios, reportes, auditoría y dispositivos.'
        : 'EKKLO is a technological ecosystem for churches. It includes EKKLO OPS, an application developed with Tauri, React, and Rust to manage services, reporting, auditing, and devices.';
    }

    return lang === 'es'
      ? '[Modo Simulado] La integración completa con el agente LLM estará disponible próximamente. Por ahora, solo respondo algunas palabras clave o mediante comandos locales (escribe /help).'
      : '[Mock Mode] Full LLM agent integration will be available soon. For now, I only respond to a few keywords or via local commands (type /help).';
  }

  async streamMessage(
    messages: ChatMessage[],
    onChunk: (chunk: string) => void,
    options?: ChatOptions
  ): Promise<void> {
    const fullResponse = await this.sendMessage(messages, options);

    const words = fullResponse.split(' ');
    for (let i = 0; i < words.length; i++) {
      await delay(50 + Math.random() * 50);
      onChunk(words[i] + (i === words.length - 1 ? '' : ' '));
    }
  }
}

export const mockChatProvider = new MockChatProvider();
