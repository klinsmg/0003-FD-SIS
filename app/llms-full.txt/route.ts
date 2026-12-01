import { llmsFull, resposta } from '@/lib/llms';

export const dynamic = 'force-static';
export const GET = async () => resposta(await llmsFull());
