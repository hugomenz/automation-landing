"""Mistral Workflows SDK v4 definitions for a synthetic delivery lab."""

import asyncio
from datetime import timedelta
from typing import Literal

import mistralai.workflows as workflows
from pydantic import BaseModel, Field


class Delivery(BaseModel):
    note_id: str = Field(pattern=r"^LS-[0-9]+$")
    cartons_received: int = Field(ge=0)
    cartons_expected: int = Field(gt=0)


class Decision(BaseModel):
    outcome: Literal["approve", "reject"]
    reviewer: str = Field(min_length=1, max_length=80)


@workflows.activity(start_to_close_timeout=timedelta(seconds=10), retry_policy_max_attempts=3)
async def compare_delivery(delivery: Delivery) -> dict:
    """Compare only the sample counts supplied on input."""
    difference = delivery.cartons_received - delivery.cartons_expected
    return {
        "note_id": delivery.note_id,
        "difference": difference,
        "status": "matched" if difference == 0 else "needs_review",
    }


@workflows.workflow.define(name="menz-demo-delivery-intake")
class DeliveryIntake:
    @workflows.workflow.entrypoint
    async def run(self, delivery: Delivery) -> dict:
        return await compare_delivery(delivery)


@workflows.workflow.define(name="menz-demo-delivery-batch")
class DeliveryBatch:
    @workflows.workflow.entrypoint
    async def run(self, deliveries: list[Delivery]) -> dict:
        if not 1 <= len(deliveries) <= 5 or len({d.note_id for d in deliveries}) != len(deliveries):
            return {"status": "invalid_batch", "review": []}
        results = [await compare_delivery(delivery) for delivery in deliveries]
        return {
            "status": "checked",
            "review": [result for result in results if result["status"] == "needs_review"],
        }


@workflows.workflow.define(name="menz-demo-delivery-approval")
class DeliveryApproval:
    def __init__(self) -> None:
        self.decision: Decision | None = None

    @workflows.workflow.signal(name="review_delivery")
    async def review(self, decision: Decision) -> None:
        if self.decision is None:
            self.decision = decision

    @workflows.workflow.entrypoint
    async def run(self, delivery: Delivery) -> dict:
        result = await compare_delivery(delivery)
        if result["status"] == "matched":
            return result
        try:
            await workflows.workflow.wait_condition(
                lambda: self.decision is not None, timeout=timedelta(minutes=10)
            )
        except asyncio.TimeoutError:
            return {**result, "status": "expired"}

        assert self.decision is not None
        return {
            **result,
            "status": "approved" if self.decision.outcome == "approve" else "rejected",
            "reviewer": self.decision.reviewer,
        }
