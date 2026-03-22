import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  let remainingCalories = 0;
  
  try {
    const body = await request.json();
    remainingCalories = body.remainingCalories;

    if (!remainingCalories || remainingCalories <= 0) {
      return NextResponse.json(
        { error: 'Invalid remaining calories' },
        { status: 400 }
      );
    }

    // Using a free AI API - you can replace with OpenRouter, HuggingFace, or any other free API
    // For this demo, we'll use a simple rule-based system with some variety
    
    const suggestions = [
      `Try a ${Math.round(remainingCalories * 0.3)}cal chicken breast with ${Math.round(remainingCalories * 0.2)}cal quinoa and steamed vegetables!`,
      `How about a ${Math.round(remainingCalories * 0.4)}cal salmon fillet with roasted sweet potato and asparagus?`,
      `Consider a ${Math.round(remainingCalories * 0.25)}cal Greek yogurt parfait with berries and nuts (${Math.round(remainingCalories * 0.15)}cal granola).`,
      `Try a ${Math.round(remainingCalories * 0.35)}cal turkey wrap with whole wheat tortilla, lettuce, and avocado.`,
      `How about a ${Math.round(remainingCalories * 0.3)}cal protein smoothie with banana, protein powder, and almond milk?`,
      `Consider a ${Math.round(remainingCalories * 0.45)}cal lentil soup with whole grain bread and a side salad.`,
      `Try a ${Math.round(remainingCalories * 0.4)}cal stir-fry with tofu, mixed vegetables, and brown rice.`,
    ];

    const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];

    return NextResponse.json({ suggestion: randomSuggestion });
  } catch (error) {
    console.error('AI suggestion error:', error);
    
    // Fallback suggestion
    const fallbackSuggestion = remainingCalories > 500 
      ? `Try a balanced meal with lean protein (${Math.round(remainingCalories * 0.3)}cal), complex carbs (${Math.round(remainingCalories * 0.4)}cal), and vegetables (${Math.round(remainingCalories * 0.3)}cal)!`
      : `Try a light snack like Greek yogurt with berries or a handful of nuts!`;

    return NextResponse.json({ suggestion: fallbackSuggestion });
  }
}
