// src/auth.js - Autenticação simples com localStorage (sem backend)
 
// devolve o fallback se o valor vier null/undefined/""
function safeParse(json, fallback) {
  if (json == null || json === "") return fallback;
  try { return JSON.parse(json); } catch { return fallback; }
}
 
const LS_USERS_KEY = 'pb_users';
const LS_CURRENT_KEY = 'pb_current_user';
 
function getUsers() {
  // garante array mesmo se chave não existir ou estiver corrompida
  return safeParse(localStorage.getItem(LS_USERS_KEY), []) || [];
}
function setUsers(users) { localStorage.setItem(LS_USERS_KEY, JSON.stringify(users || [])); }
 
function getCurrent() {
  return safeParse(localStorage.getItem(LS_CURRENT_KEY), null);
}
function setCurrent(user) {
  if (user) localStorage.setItem(LS_CURRENT_KEY, JSON.stringify(user));
  else localStorage.removeItem(LS_CURRENT_KEY);
}
 
/** Registra um novo usuário localmente */
export async function register({ nome, email, senha }) {
  nome = String(nome || '').trim();
  email = String(email || '').trim();
  senha = String(senha || '');
 
  if (!nome || !email || !senha) {
    return { ok: false, message: 'Preencha nome, e-mail e senha.' };
  }
 
  const users = getUsers(); // agora sempre é []
  const exists = users.find(u => (u.email || '').toLowerCase() === email.toLowerCase());
  if (exists) {
    return { ok: false, message: 'Já existe uma conta com este e-mail.' };
  }
 
  const user = { nome, email, senha };
  users.push(user);
  setUsers(users);
 
  // cria “sessão” local
  setCurrent({ nome: user.nome, email: user.email });
 
  return { ok: true, message: 'Cadastro realizado com sucesso.', user: { nome: user.nome, email: user.email } };
}
 
/** Faz login localmente */
export async function login(email, senha) {
  email = String(email || '').trim();
  senha = String(senha || '');
 
  if (!email || !senha) throw new Error('Informe e-mail e senha.');
 
  const users = getUsers(); // sempre array
  const user = users.find(
    u => (u.email || '').toLowerCase() === email.toLowerCase() && u.senha === senha
  );
  if (!user) throw new Error('Credenciais inválidas');
 
  setCurrent({ nome: user.nome, email: user.email });
  return { ok: true, user: { nome: user.nome, email: user.email } };
}
 
/** Encerra sessão local */
export async function logout() {
  setCurrent(null);
  return { ok: true };
}
 
/** Verifica sessão atual */
export async function checkAuth() {
  const cur = getCurrent();
  if (cur) return { authenticated: true, user: cur };
  return { authenticated: false };
}
 