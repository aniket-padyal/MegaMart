const CURRENT_USER_KEY = "megamart_current_user";
const USERS_DB_KEY = "megamart_users_db";

const DEFAULT_USERS = [
  {
    id: "user_1",
    name: "Aniket",
    email: "user1@megamart.com",
    password: "123",
  },
  {
    id: "user_2",
    name: "User Two",
    email: "user2@megamart.com",
    password: "123",
  },
];

function getAllUsers() {
  const stored = JSON.parse(localStorage.getItem(USERS_DB_KEY));
  if (!stored) {
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  }
  return stored;
}

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
  } catch {
    return null;
  }
}

export function signUp(name, email, password) {
  const users = getAllUsers();
  const exists = users.some(
    (u) => u.email.toLowerCase() === email.toLowerCase(),
  );
  if (exists) {
    return { success: false, message: "Email is already registered." };
  }

  const newUser = {
    id: "user_" + Date.now(),
    name,
    email,
    password,
  };

  users.push(newUser);
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));

  return signIn(email, password);
}

export function signIn(email, password) {
  const users = getAllUsers();
  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  );

  if (!user) {
    return { success: false, message: "Invalid email or password." };
  }

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify({ id: user.id, name: user.name, email: user.email }),
  );

  window.dispatchEvent(new Event("authChanged"));
  window.dispatchEvent(new Event("cartUpdated"));
  window.dispatchEvent(new Event("wishlistUpdated"));
  return { success: true };
}

export function signOut() {
  localStorage.removeItem(CURRENT_USER_KEY);
  window.dispatchEvent(new Event("authChanged"));
  window.dispatchEvent(new Event("cartUpdated"));
  window.dispatchEvent(new Event("wishlistUpdated"));
}
