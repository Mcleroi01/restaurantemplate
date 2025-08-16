import { supabase } from '../lib/supabase';
import { MenuItem, ContactMessage, OpeningHours, Reservation } from '../types';

export const supabaseService = {
  // Menu Items
  async getMenuItems(): Promise<MenuItem[]> {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .order('category', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  async getMenuItemsByCategory(category: string): Promise<MenuItem[]> {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .eq('category', category)
      .order('name', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  // Contact Messages
  async createContactMessage(message: Omit<ContactMessage, 'id' | 'created_at'>): Promise<ContactMessage> {
    const { data, error } = await supabase
      .from('contact_messages')
      .insert([message])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Opening Hours
  async getOpeningHours(): Promise<OpeningHours[]> {
    const { data, error } = await supabase
      .from('opening_hours')
      .select('*')
      .order('id', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  // Reservations
  async createReservation(reservation: Omit<Reservation, 'id' | 'status' | 'created_at' | 'updated_at'>): Promise<Reservation> {
    const { data, error } = await supabase
      .from('reservations')
      .insert([{ ...reservation, status: 'pending' }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getReservations(): Promise<Reservation[]> {
    const { data, error } = await supabase
      .from('reservations')
      .select('*')
      .order('date', { ascending: true })
      .order('time', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  async updateReservationStatus(id: string, status: 'pending' | 'confirmed' | 'cancelled'): Promise<Reservation> {
    const { data, error } = await supabase
      .from('reservations')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getReservationById(id: string): Promise<Reservation | null> {
    const { data, error } = await supabase
      .from('reservations')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) return null;
    return data;
  }
};