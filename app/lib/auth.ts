/**
 * 인증이 필요한 API 요청을 보내는 유틸리티
 * 401 응답 시 자동으로 토큰 갱신을 시도합니다.
 */
export async function fetchWithAuth(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const response = await fetch(url, {
    ...options,
    credentials: 'include', // 쿠키 포함
  });

  // 401 응답이면 토큰 갱신 시도
  if (response.status === 401) {
    const refreshResponse = await fetch('/api/auth/refresh', {
      method: 'POST',
      credentials: 'include',
    });

    if (refreshResponse.ok) {
      // 토큰 갱신 성공 - 원래 요청 재시도
      return fetch(url, {
        ...options,
        credentials: 'include',
      });
    } else {
      // 토큰 갱신 실패 - 로그인 페이지로 이동
      window.location.href = '/login';
      throw new Error('인증이 만료되었습니다.');
    }
  }

  return response;
}

/**
 * 로그아웃 처리
 */
export async function logout(): Promise<void> {
  await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include',
  });
  window.location.href = '/login';
}
