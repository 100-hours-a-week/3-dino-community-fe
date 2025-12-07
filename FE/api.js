async function apiFetch(url, options = {}) {
  const finalOptions = {
    ...options,
    credentials: 'include', // 쿠키 항상 포함
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  };

  let res = await fetch(url, finalOptions);

  // 1. access token 만료로 401이 온 경우
  if (res.status === 401) {
    // 2. refresh 시도
    const refreshRes = await fetch('/api/auth/refresh', {
      method: 'POST',
      credentials: 'include',
    });

    if (refreshRes.ok) {
      // 3. 재발급 성공했으면, 원래 요청 한 번 더 재시도
      res = await fetch(url, finalOptions);
    } else {
      // 4. refresh도 실패하면 -> 로그인 페이지로 이동하거나 처리
      window.location.href = '/login.html';
      return res;
    }
  }

  return res;
}

export { apiFetch };