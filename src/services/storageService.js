const TOKEN_KEY = '@VagasBot:token';

class StorageService {
  saveToken(token) {
    if (typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_KEY, token);
    }
  }

  getToken() {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(TOKEN_KEY);
    }
    return null;
  }

  removeToken() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY);
    }
  }

  clear() {
    if (typeof window !== 'undefined') {
      localStorage.clear();
    }
  }
}

export const storageService = new StorageService();