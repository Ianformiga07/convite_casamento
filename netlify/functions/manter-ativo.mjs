// =====================================================================
//  Função agendada do Netlify: roda uma vez por dia e faz uma consulta
//  leve ao Supabase, para o projeto gratuito não ser pausado por
//  inatividade até o casamento.
//
//  Usa as variáveis SUPABASE_URL e SUPABASE_ANON_KEY do Netlify. Se elas
//  não estiverem definidas, usa a mesma conexão pública do site
//  (assets/js/config.js), para nunca deixar de rodar.
// =====================================================================
const PADRAO = {
  url: "https://tadmvyevaqhzzicgsnyg.supabase.co",
  chave: "sb_publishable_8kFjzFrUoK1yKMFBU9CeAw_8IyFlIuC"
};

export default async () => {
  const url = (process.env.SUPABASE_URL || PADRAO.url).trim().replace(/\/+$/, "");
  const chave = (process.env.SUPABASE_ANON_KEY || PADRAO.chave).trim();

  try {
    const r = await fetch(`${url}/rest/v1/rpc/obter_site`, {
      method: "POST",
      headers: { apikey: chave, Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
      body: "{}"
    });
    console.log(`Supabase respondeu ${r.status}`);
    return new Response(`ok ${r.status}`);
  } catch (e) {
    console.error(`Falha ao falar com o Supabase: ${e.message}`);
    return new Response(`erro: ${e.message}`, { status: 502 });
  }
};

export const config = { schedule: "@daily" };
