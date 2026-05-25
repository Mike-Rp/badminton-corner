import { Injectable, signal } from '@angular/core';
import { supabaseClient } from '../../supabaseClient';

export interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  role: 'customer' | 'admin';
}

@Injectable({ providedIn: 'root' })
export class UserService {
  isLoggedIn = signal(false);
  user = signal<UserInfo | null>(null);
  errorMessage = signal<string | null>(null);

  async init(): Promise<void> {
    const { data } = await supabaseClient.auth.getSession();
    const session = data.session;

    if (!session) return;

    const email = session.user.email!;

    // Check if admin
    const { data: adminData } = await supabaseClient
      .from('admin')
      .select('email')
      .eq('email', email)
      .single();

    if (adminData) {
      this.user.set({ firstName: 'Admin', lastName: '', email, address: '', role: 'admin' });
      this.isLoggedIn.set(true);
      return;
    }

    // Check if customer
    const { data: customerData } = await supabaseClient
      .from('customer')
      .select('first_name, last_name, email, address')
      .eq('email', email)
      .single();

    if (customerData) {
      this.user.set({
        firstName: customerData.first_name,
        lastName: customerData.last_name,
        email: customerData.email,
        address: customerData.address,
        role: 'customer',
      });
      this.isLoggedIn.set(true);
    }
  }

  async signup(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    address: string
  ): Promise<boolean> {
    this.errorMessage.set(null);

    // Step 1 — Create auth account
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: `${firstName} ${lastName}`,
        }
      }
    });

    if (error) {
      this.errorMessage.set(error.message);
      return false;
    }

    // Step 2 — Insert into customer table
    const { error: insertError } = await supabaseClient
      .from('customer')
      .insert({
        id: data.user?.id,
        email,
        first_name: firstName,
        last_name: lastName,
        address,
      });

    if (insertError) {
      this.errorMessage.set(insertError.message);
      return false;
    }

    this.user.set({ firstName, lastName, email, address, role: 'customer' });
    this.isLoggedIn.set(true);
    return true;
  }

  async login(email: string, password: string): Promise<boolean> {
    this.errorMessage.set(null);

    // Step 1 — Authenticate
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });

    if (error) {
      this.errorMessage.set(error.message);
      return false;
    }

    // Step 2 — Check if admin
    const { data: adminData } = await supabaseClient
      .from('admin')
      .select('email')
      .eq('email', email)
      .single();

    if (adminData) {
      this.user.set({ firstName: 'Admin', lastName: '', email, address: '', role: 'admin' });
      this.isLoggedIn.set(true);
      return true;
    }

    // Step 3 — Check if customer
    const { data: customerData, error: customerError } = await supabaseClient
      .from('customer')
      .select('first_name, last_name, email, address')
      .eq('email', email)
      .single();

    if (customerError || !customerData) {
      this.errorMessage.set('Account not found.');
      return false;
    }

    this.user.set({
      firstName: customerData.first_name,
      lastName: customerData.last_name,
      email: customerData.email,
      address: customerData.address,
      role: 'customer',
    });
    this.isLoggedIn.set(true);
    return true;
  }

  async logout(): Promise<void> {
    await supabaseClient.auth.signOut();
    this.user.set(null);
    this.isLoggedIn.set(false);
  }
}