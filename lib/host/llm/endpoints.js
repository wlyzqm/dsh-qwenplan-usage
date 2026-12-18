/**
 * Token Plan model endpoints.
 *
 * The sidebar offers the two supported Token Plan hosts as explicit cards, plus
 * any custom endpoint cards the user adds. There is no automatic credential
 * adoption across hosts: an endpoint is selected explicitly, and its key is
 * resolved against that host. The overseas QwenCloud Token Plan host is not
 * offered.
 */

import {
  BAILIAN_CN_BASE_URL,
  DEFAULT_API_KEY_ENV,
  OFFICIAL_BASE_URL,
} from './constants.js';

/** Base URL of the retired split host, kept only to resolve legacy profiles. */
export const LEGACY_SPLIT_BASE_URL = 'https://token-plan.maas.qianwenai.com/compatible-mode/v1';

/** The supported built-in hosts, in sidebar display order. */
export const TOKEN_PLAN_ENDPOINTS = Object.freeze([
  Object.freeze({
    id: 'official',
    baseURL: OFFICIAL_BASE_URL,
    defaultApiKeyEnv: DEFAULT_API_KEY_ENV,
    requiresTokenPlanKey: true,
  }),
  Object.freeze({
    id: 'bailian-cn',
    baseURL: BAILIAN_CN_BASE_URL,
    defaultApiKeyEnv: DEFAULT_API_KEY_ENV,
    requiresTokenPlanKey: true,
  }),
]);

/** Built-in endpoint ids. */
export const TOKEN_PLAN_ENDPOINT_IDS = Object.freeze(TOKEN_PLAN_ENDPOINTS.map(({ id }) => id));

/** Endpoint offered before any profile is configured. */
export const DEFAULT_ENDPOINT_ID = 'official';

/**
 * Resolve one built-in endpoint id.
 * @param {string} id - endpoint id.
 * @returns {{id: string, baseURL: string, defaultApiKeyEnv: string, requiresTokenPlanKey: boolean} | undefined} built-in endpoint.
 */
export function endpointById(id) {
  return TOKEN_PLAN_ENDPOINTS.find((endpoint) => endpoint.id === id);
}

/**
 * Resolve one built-in endpoint by its normalized base URL.
 * @param {string | undefined} url - candidate base URL.
 * @returns {{id: string, baseURL: string, defaultApiKeyEnv: string, requiresTokenPlanKey: boolean} | undefined} built-in endpoint.
 */
export function endpointByBaseURL(url) {
  return TOKEN_PLAN_ENDPOINTS.find((endpoint) => endpoint.baseURL === url);
}

/**
 * True when the URL is one of the supported built-in hosts.
 * @param {string | undefined} url - candidate base URL.
 * @returns true for a built-in host.
 */
export function isTokenPlanEndpoint(url) {
  return endpointByBaseURL(url) !== undefined;
}
