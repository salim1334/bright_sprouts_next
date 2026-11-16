export async function register() {
  if (process.env.NEXT_RUNTIME === 'edge') {
    return;
  }

  try {
    const { validateProductionEnv } = await import('@/lib/env/validate-production');
    validateProductionEnv();
  } catch (error) {
    // Never crash the server on Firebase/Cloud Functions — missing env at cold start
    // would otherwise return 500 for every /api/* route.
    console.error(
      '[env] Production configuration warning:',
      error instanceof Error ? error.message : error,
    );
  }
}
