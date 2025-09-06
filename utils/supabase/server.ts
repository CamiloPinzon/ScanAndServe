import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function CreateClient() {
	const cookieStore = await cookies();

	return createServerClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.SUPABASE_SERVICE_ROLE_KEY!,
		{
			cookies: {
				getAll() {
					return cookieStore.getAll();
				},
				setAll(
					cookiesToSet: Array<{
						name: string;
						value: string;
						[key: string]: unknown;
					}>
				) {
					try {
						cookiesToSet.forEach(
							({
								name,
								value,
								...options
							}: {
								name: string;
								value: string;
								[key: string]: unknown;
							}) => {
								cookieStore.set(name, value, options);
							}
						);
					} catch (error) {
						console.error("Error setting cookies:", error);
					}
				},
			},
		}
	);
}
