// ====================== Router Structure & Page Layouts ======================
// 1. Landing Page (root "/")
//    - Components (in order): 
//        <NavBar />, <SearchBar />, <BannerSection />, <Voucher />, <Categories />,
             <Products />, <Footer /> <GuessLog /> <GuessNotice />
// 2. Search Page ("/search")
//    - Components (in order):
//        <NavBar />, <SearchBar />, <SearchInfo />, <Filter />,
 <Products />, <Pagination />, <Footer /> <GuessLog /> <GuessNotice />
// -----------------------------------------------------------------------------
// Shared Layout
// - Both LandingPage and SearchPage share common components: 
//     <NavBar />, <SearchBar />, and <Footer /> <GuessLog /> <GuessNotice /> .
// - These are abstracted into a reusable layout component <GuestLayout />.
// - Inside <GuestLayout />, the `children` slot renders the page-specific
//   components (LandingPage or SearchPage).
// -----------------------------------------------------------------------------
// Page Organization
// - Each page has a dedicated file to keep things modular and clean:
//     • landingpage.jsx → contains page-specific sections for root page
//     • searchpage.jsx  → contains page-specific sections for search results
//


//  Router Usage (router.jsx) :
//   <Route element={<GuestLayout />}>
//       <Route index element={<LandingPage />} />
//       <Route path="search" element={<SearchPage />} />
//   </Route>
//

// ====================== Example: GuestLayout with LandingPage & SearchPage ======================
//
// GuestLayout.jsx
// -----------------------------------------------------------------------------
// <NavBar />
// <SearchBar />
// <Outlet />   <-- here goes page-specific content
// <Footer />
// <GuessLog />
// <GuessNotice />
// -----------------------------------------------------------------------------
// LandingPage.jsx (child of GuestLayout)
// -----------------------------------------------------------------------------
// <BannerSection />
// <Voucher />
// <Categories />
// <Products />
//
// -----------------------------------------------------------------------------
// SearchPage.jsx (child of GuestLayout)
// -----------------------------------------------------------------------------
// <SearchInfo />
// <Filter />
// <Products />
// <Pagination />
//


// -----------------------------------------------------------------------------
// Auth Pages (Login / Signup)
// - Different UI styles are required for customers and sellers.
// - Core reusable components: <SignInContent />, <SignUpContent />.
// - Wrapper components provide role-specific forms and styling:
//     • Customer: <SignInForm />, <SignUpForm /> 
//     • Seller/Shipper: Reuse <SignInContent />, <SignUpContent /> inside 
//       <SellerLayout /> and <ShipperLayout />.
//
// -----------------------------------------------------------------------------
