"""Mistral Agents SDK example with a single read-only synthetic tool."""

from typing import Literal

from mistralai import agents


@agents.tool
async def read_demo_delivery(order_id: Literal["SO-18"]) -> dict:
    """Return received and expected cartons for the demo order SO-18."""
    if order_id != "SO-18":
        raise ValueError("Order is outside the demo scope")
    return {"order_id": order_id, "received": 5, "expected": 8, "note_id": "LS-017"}


agent = agents.Agent(
    model="mistral-large-latest",
    name="menz-demo-delivery-assistant",
    instructions=(
        "Use the tool for order SO-18. Draft a short note for a human reviewer. "
        "Use tool facts only. If the order is unknown, ask for a human review."
    ),
    tools=[read_demo_delivery],
)
