'use client';
import { useEffect } from 'react';
// Depois de confirmar, apaga o rascunho guardado no navegador pelo fluxo de reserva.
export default function LimparReserva() {
  useEffect(() => { try { sessionStorage.removeItem('oue-reserva'); } catch { /* ignora */ } }, []);
  return null;
}
