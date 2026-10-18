# Install On iPhone (Free Apple ID)

This workflow installs directly from Xcode to your own device. No paid developer account is required.

## 1. Requirements

- Mac with Xcode installed
- iPhone running iOS 16+
- Apple ID added in Xcode (`Xcode > Settings > Accounts`)
- Homebrew + XcodeGen installed:

```bash
brew install xcodegen
```

## 2. Generate the app project

From repo root:

```bash
cd apps/ios
./scripts/bootstrap_phone_app.sh
```

This generates:

- `apps/ios/FinanceAgentPhone/FinanceAgentPhone.xcodeproj`

## 3. Open and configure signing

1. Open `apps/ios/FinanceAgentPhone/FinanceAgentPhone.xcodeproj` in Xcode.
2. Select target `FinanceAgentPhone`.
3. In `Signing & Capabilities`:
- Enable `Automatically manage signing`
- Choose your `Personal Team`
- Set a unique bundle id (for example `com.hamish.financeagent.phone`)

## 4. Capabilities and plist (already preconfigured)

These are already in the scaffold:

- `UIBackgroundModes` includes `fetch`
- `BGTaskSchedulerPermittedIdentifiers` includes `com.financeagent.mobile.inboxrefresh`

No paid entitlement is required for local notifications.

## 5. Install on device

1. Connect iPhone and trust the Mac.
2. Enable Developer Mode on iPhone if prompted.
3. In Xcode, select your iPhone as run destination.
4. Press `Run`.

On first launch, enter:

- API Base URL (example: `https://api.yourdomain.com`)
- User ID
- Internal API key
- Optional pipeline token

## 6. Free provisioning limits

- Free provisioning generally expires after ~7 days.
- Reconnect iPhone and press `Run` again to refresh signing.

## Optional: Release archive

Once signing is set, you can archive from Xcode (`Product > Archive`) for cleaner local distribution/reinstall.
