import raw from "@/data/parinthon.json" with { type: "json" }
import type { Portfolio } from "@/types/portfolio"

export const portfolio = raw satisfies Portfolio
