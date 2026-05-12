import axios from 'axios';

export async function betterDescription(description: string): Promise<string> {
  const { data } = await axios.post<{ output: string }>('/api/gemini', {
    description,
  });
  return data.output;
}
