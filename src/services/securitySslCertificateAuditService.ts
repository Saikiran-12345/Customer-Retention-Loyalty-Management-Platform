/**
 * Enterprise SSL/TLS Certificate & Domain Security Audit Service
 */

import { storageService } from './storageService';

export interface SslCertificateItem {
  id: string;
  domainName: string;
  issuerAuthority: 'DigiCert TLS RSA SHA256' | 'Let\'s Encrypt Authority X3' | 'Cloudflare Managed';
  daysUntilExpiry: number;
  cipherSuiteStrength: '256-bit AES-GCM' | '128-bit AES';
  status: 'valid' | 'renewal_pending' | 'expired';
}

const STORAGE_KEY = 'crm_ssl_certificates';

export const INITIAL_SSL_CERTIFICATES: SslCertificateItem[] = [
  {
    id: 'ssl-1',
    domainName: 'app.retention-loyalty.internal',
    issuerAuthority: 'DigiCert TLS RSA SHA256',
    daysUntilExpiry: 240,
    cipherSuiteStrength: '256-bit AES-GCM',
    status: 'valid',
  },
  {
    id: 'ssl-2',
    domainName: 'api.retention-loyalty.internal',
    issuerAuthority: 'Cloudflare Managed',
    daysUntilExpiry: 45,
    cipherSuiteStrength: '256-bit AES-GCM',
    status: 'valid',
  },
];

export class SecuritySslCertificateAuditService {
  getAll(): SslCertificateItem[] {
    return storageService.getItem<SslCertificateItem[]>(STORAGE_KEY, INITIAL_SSL_CERTIFICATES);
  }
}

export const securitySslCertificateAuditService = new SecuritySslCertificateAuditService();
