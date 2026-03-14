# Svi Za Sto - Mobile Application

A comprehensive food ordering and delivery management mobile application built with React Native. The platform is designed with a focus on performance, secure token management, and modern UI/UX patterns.

## 🚀 Tech Stack & Architecture

- **Framework:** React Native (v0.79)
- **State Management:** Zustand
- **Navigation:** React Navigation v7 (Native Stack)
- **Styling:** NativeWind (Tailwind CSS for React Native) & Reanimated 3
- **Network Protocol:** Axios
- **Security:** React Native Keychain (Secure Enclave / Keystore token storage)
- **Form Handling:** Formik & Yup

## 🧠 Architectural Highlights

- **Custom Hooks over Component bloat:** Business logic (like authentication, pagination, sorting) is decoupled from the UI layer using hooks (e.g., `useLogin`, `useDeliveryPlan`).
- **Secure Authentication Flow:** JWT tokens are never exposed to plain AsyncStorage. `react-native-keychain` handles secure persistence natively.
- **Declarative Error Handling:** A centralized `<AxiosErrorHandler />` component sits above the routing layer taking care of network disconnects and `401 Unauthorized` token invalidations automatically.
- **Custom Native Integrations:** Implements patched/forked tools like `@svi-za-sto/rn-range-slider` to meet exact UI requirements without compromising performance.

## 📦 Features

- **Authentication:** Full JWT Auth flow (Login, Register, Password Recovery).
- **Product Catalog:** Categories, Dynamic Product Search, Trendy Products, and Vendor Offers.
- **Cart & Order Management:** Complex cart logic, Address Creation (Geocoding), Order History, and Single Order Tracking.
- **User Economy:** "User Savings" tracking, Platinum Manufacturers, and user profiles.
- **Social & Push:** "Community" screen and Push Notification integration.

## 🛠 Setup & Installation

**Prerequisites:** Node `>=18`, Ruby (for iOS CocoaPods), React Native CLI environment setup.

```bash
# Clone the repository
git clone https://github.com/ericstefan02/svizasto.git

# Install dependencies
npm install

# Install iOS Pods
cd ios && pod install && cd ..
```

### Running the App

```bash
# Start the Metro Bundler
npm start

# Run on iOS Simulator
npm run ios

# Run on Android Emulator
npm run android
```

## 🧪 Testing

Jest and React Test Renderer are configured for component and logic testing.

```bash
npm run test
```
