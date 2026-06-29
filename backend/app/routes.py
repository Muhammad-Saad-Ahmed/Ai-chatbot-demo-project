"""API route handlers."""

from fastapi import APIRouter, HTTPException

from .models import ChatRequest, ChatResponse, HealthResponse
from .gemini import generate_chat_response

router = APIRouter(prefix="/api")


@router.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint."""
    return HealthResponse(status="ok", message="Server is healthy and ready.")


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """Chat with Gemini AI."""
    try:
        result = generate_chat_response(
            messages=request.messages,
            system_instruction=request.systemInstruction,
            temperature=request.temperature or 0.7,
            use_search=request.useSearch or False,
        )
        return ChatResponse(
            role="assistant",
            content=result["content"],
            citations=result["citations"],
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e) or "An internal error occurred while communicating with the Gemini API.",
        )
