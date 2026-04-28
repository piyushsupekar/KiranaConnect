import {
  onAuthStateChanged,
  PhoneAuthProvider,
  signInWithCredential,
  signOut
} from "firebase/auth";

import { auth } from "./firebase";
import { normalizeIndianPhone } from "../utils/formatters";

export function subscribeToAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function sendOtp(phoneNumber, verifier) {
  const provider = new PhoneAuthProvider(auth);
  return provider.verifyPhoneNumber(normalizeIndianPhone(phoneNumber), verifier);
}

export async function verifyOtp(verificationId, otp) {
  const credential = PhoneAuthProvider.credential(verificationId, otp);
  return signInWithCredential(auth, credential);
}

export function logout() {
  return signOut(auth);
}
