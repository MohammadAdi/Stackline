import { handle } from "@/lib/services/submission";
import { live } from "@/lib/services/config";
export async function POST(
  request: Request,
  { params }: { params: Promise<{ kind: string }> },
) {
  return handle(request, (await params).kind, live);
}
// Override Next's automatic preflight. Other verbs receive framework 405.
export const OPTIONS = POST;
