# iOS App

This folder now contains:

- Swift package module: `apps/ios/Sources/ios`
- Device app scaffold: `apps/ios/FinanceAgentPhone`
- One-command project bootstrap: `apps/ios/scripts/bootstrap_phone_app.sh`

## What is ready

- Inbox UI + category confirmation flow
- API client + sync pipeline
- Local notification scheduling for new-to-classify transactions
- Background refresh task wiring (`com.financeagent.mobile.inboxrefresh`)
- Session setup screen for base URL/user/key/token
- iOS app target template with `Info.plist`, entitlements, assets catalog, and XcodeGen project spec

## Build package locally

```bash
cd apps/ios
swift build
```

## Generate openable Xcode app project

```bash
cd apps/ios
./scripts/bootstrap_phone_app.sh
```

This generates:

- `apps/ios/FinanceAgentPhone/FinanceAgentPhone.xcodeproj`

Then open that project in Xcode and follow `XCODE_BUILD_AND_DISTRIBUTE.md`.
