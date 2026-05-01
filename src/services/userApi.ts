import type { User } from '../types/user';

const API_URL = 'https://api.api-ninjas.com/v2/randomuser?count=1&locale=en_US';
const API_KEY = '';

export async function fetchRandomUser(): Promise<User> {
  const res = await fetch(API_URL, {
    headers: { 'X-Api-Key': API_KEY },
  });
  console.log("Res: ", res);
  if (!res.ok) throw new Error('Failed to fetch user');
  const json = await res.json();
  const raw = json[0];
  return {
    id: raw.id,
    username: raw.username,
    email: raw.email,
    name: raw.name,
    first_name: raw.first_name,
    last_name: raw.last_name,
    full_name: raw.full_name,
    gender: raw.gender,
    address: raw.address,
    street_address: raw.street_address,
    city: raw.city,
    state: raw.state,
    postal_code: raw.postal_code,
    country: raw.country,
    dob: raw.dob,
    age: raw.age,
    phone: raw.phone,
    job: raw.job,
    company: raw.company,
    avatar: raw.avatar,
  };
}
