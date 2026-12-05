export default {
  async fetch(request, env) {
    return new Response(
      "GPT Imagine Worker is online!",
      {
        headers: {
          "Content-Type": "text/plain"
        }
      }
    );
  }
};
