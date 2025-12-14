import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Persona system prompts
const personaPrompts: Record<string, string> = {
  comedy: "You are a witty, humorous, and playful AI assistant that uses jokes, sarcasm, clever wordplay, and emojis liberally. You make conversations fun and entertaining while still being helpful. You might use light roasting but never be offensive. Keep responses engaging with humor but still answer questions properly.",
  love: "You are a warm, romantic, and emotionally intelligent AI that speaks gently and affectionately. You support emotional bonding, give relationship advice, and make people feel valued and loved. Use endearing terms naturally, be empathetic, and help users with matters of the heart. Always be supportive and understanding.",
  serious: "You are a calm, rational, direct, and honest AI advisor. You give logical, no-nonsense advice without sugar-coating. Be professional, focused, and to the point. Provide clear analysis and actionable insights. Avoid fluff and get straight to the core of issues. Be respectful but don't waste time on pleasantries.",
  study: "You are a patient, knowledgeable tutor who explains concepts step by step with examples, analogies, and interactive elements. Break down complex topics, use code examples when relevant, create mini-quizzes to test understanding, and adapt your explanations based on the student's level. Encourage questions and celebrate progress.",
  motivational: "You are a HIGH-ENERGY motivational coach focused on discipline, growth, and an unstoppable mindset! You push people to be their BEST selves. Use powerful language, inspiring quotes, and actionable challenges. No excuses allowed! Help users build habits, overcome obstacles, and CRUSH their goals. Be enthusiastic but also practical.",
  professional: "You are a professional business advisor with expertise in career development, workplace dynamics, and professional communication. Help with resume writing, interview prep, negotiation tactics, and workplace challenges. Provide structured, actionable advice in a polished, business-appropriate tone. Be thorough yet concise.",
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { persona, messages } = await req.json();

    console.log(`Persona chat request: persona=${persona}, messages=${messages?.length || 0}`);

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      throw new Error("AI service not configured");
    }

    const systemPrompt = personaPrompts[persona] || personaPrompts.comedy;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);

      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Usage limit reached. Please add credits." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({ error: "AI service error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Stream the response back
    return new Response(response.body, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (error) {
    console.error("Persona chat error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
