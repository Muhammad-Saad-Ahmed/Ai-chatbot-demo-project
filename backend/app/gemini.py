"""Gemini AI client and chat response generation."""

import os
from typing import List, Optional
from google import genai
from google.genai import types

from .models import ChatMessage, Citation


_client = None


def get_gemini_client() -> genai.Client:
    """Initialize and return the Gemini client singleton."""
    global _client
    if _client is None:
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise ValueError("GEMINI_API_KEY is not defined in environment variables.")
        _client = genai.Client(api_key=api_key)
    return _client


def generate_chat_response(
    messages: List[ChatMessage],
    system_instruction: Optional[str] = None,
    temperature: float = 0.7,
    use_search: bool = False,
) -> dict:
    """Generate a chat response using Gemini 3.5 Flash."""
    client = get_gemini_client()

    # Map messages to Gemini format
    contents = []
    for msg in messages:
        role = "model" if msg.role in ("assistant", "model") else "user"
        contents.append(types.Content(
            role=role,
            parts=[types.Part.from_text(text=msg.content or "")]
        ))

    # Configure tools for search grounding
    tools = [types.Tool(google_search=types.GoogleSearch())] if use_search else None

    config = types.GenerateContentConfig(
        system_instruction=system_instruction or "You are a helpful, polite, and intelligent AI assistant.",
        temperature=temperature,
        tools=tools,
    )

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=contents,
        config=config,
    )

    response_text = response.text or ""

    # Parse search grounding citations
    citations = []
    if response.candidates:
        grounding_chunks = response.candidates[0].grounding_metadata or []
        if hasattr(grounding_chunks, 'grounding_chunks'):
            for chunk in grounding_chunks.grounding_chunks:
                if hasattr(chunk, 'web') and chunk.web:
                    citations.append(Citation(
                        title=chunk.web.title,
                        uri=chunk.web.uri,
                    ))

    return {"content": response_text, "citations": citations}
