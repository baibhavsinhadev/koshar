import axios from "axios";
import { NextResponse } from "next/server";

import { getExchangeRates } from "@/services/exchange-rate.service";

export async function GET() {
  try {
    const snapshot = await getExchangeRates();

    return NextResponse.json(snapshot, {
      status: 200,
    });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("[Exchange Rates API]", {
        message: error.message,
        code: error.code,
        status: error.response?.status,
      });
    } else {
      console.error("[Exchange Rates API]", error);
    }

    return NextResponse.json(
      {
        error: {
          code: "EXCHANGE_RATES_UNAVAILABLE",
          message: "Exchange rates are temporarily unavailable.",
        },
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
