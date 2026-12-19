import { existsSync } from 'node:fs';
import path from 'node:path';
import { siteConfig } from '../config/site';
import { withBase } from './paths';

export function avatarFileExists(): boolean {
  const relative = siteConfig.avatar.src.replace(/^\//, '');
  return existsSync(path.join(process.cwd(), 'public', relative));
}

export function shouldShowAvatar(): boolean {
  return siteConfig.avatar.enabled && avatarFileExists();
}

export function avatarSrc(): string {
  return withBase(siteConfig.avatar.src.replace(/^\//, ''));
}
