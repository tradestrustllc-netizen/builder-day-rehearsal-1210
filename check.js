const button = document.querySelector('#check');
const status = document.querySelector('#status');
const endpoint = 'https://wupstfaxcngjtovqunvk.supabase.co';
const publishableKey = 'sb_publishable_nj89X2dOJvHIK773jkP-vw_zehyF_NQ';

button.addEventListener('click', async () => {
  button.disabled = true;
  status.textContent = 'Checking…';
  try {
    const response = await fetch(endpoint + '/auth/v1/settings', {
      headers: { apikey: publishableKey },
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) throw new Error('Supabase returned HTTP ' + response.status);
    await response.json();
    status.textContent = 'Supabase Auth responded.';
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
