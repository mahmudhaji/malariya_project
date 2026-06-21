'use client';

import { MalariaCase } from "./types";
import {
  getCases as apiGetCases,
  saveCase as apiSaveCase,
  updateCase as apiUpdateCase,
  deleteCase as apiDeleteCase
} from "@/app/actions/cases";

/**
 * ✅ FIXED: Always read from SERVER, not localStorage
 */
export async function getCases(): Promise<MalariaCase[]> {
  try {
    return await apiGetCases();
  } catch (error) {
    console.error("Failed to fetch cases:", error);
    return [];
  }
}

/**
 * Save to server
 */
export async function saveCase(newCase: MalariaCase) {
  await apiSaveCase(newCase);
}

/**
 * Update case
 */
export async function updateCase(updatedCase: MalariaCase) {
  await apiUpdateCase(updatedCase);
}

/**
 * Delete case
 */
export async function deleteCase(id: string) {
  await apiDeleteCase(id);
}