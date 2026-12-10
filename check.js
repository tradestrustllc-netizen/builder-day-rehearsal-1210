const button = document.querySelector('#check');
const status = document.querySelector('#status');
const checkedAt = document.querySelector('#checked-at');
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
    const settings = await response.json();
    if (!settings.external || typeof settings.external !== 'object') {
      throw new Error('Supabase returned an unexpected response.');
    }
    status.textContent = 'Supabase Auth responded.';
    checkedAt.textContent = 'Last successful check: ' + new Date().toLocaleTimeString();
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
