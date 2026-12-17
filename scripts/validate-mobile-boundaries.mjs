import fs from 'node:fs';

for (const platform of ['mobile-android', 'mobile-ios']) {
  const contractPath = `apps/${platform}/integration-contract.json`;
  if (fs.existsSync(contractPath)) {
    const contract = JSON.parse(fs.readFileSync(contractPath, 'utf8'));
    if (contract.status !== 'placeholder') {
      throw new Error(`${platform} contract must remain a placeholder until implementation approval`);
    }
    if (contract.buildStatus !== 'not-implemented') {
      throw new Error(`${platform} build status is inconsistent with the contract boundary`);
    }
  }
}

const android = JSON.parse(fs.readFileSync('apps/mobile-android/integration-contract.json', 'utf8'));
if (android.identity?.singleBidhaaLinkSubject !== true) {
  throw new Error('Android contract must preserve the shared BidhaaLink subject');
}
if (android.identity?.credentialsForwardedToDomains !== false) {
  throw new Error('Android contract must not forward shared credentials to domains');
}

console.log('Mobile boundary validation passed');
