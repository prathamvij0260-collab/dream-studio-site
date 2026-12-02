DREAM STUDIO PRINT — V5 SECTION UPDATE

1. Extract this ZIP. Upload the 14 JS and WebP files (everything except this README) into the ROOT of the existing dream-studio-site GitHub repository. Replace the two existing JS files and five existing card-finish images if prompted. Commit to main.
2. In index.html, ensure these are the only three product-related script tags, in this order directly above </body>. Remove any duplicate tags elsewhere in the file, including older versions with ?v= query parameters. Keep all other website code unchanged.

<script src="script.js" defer></script>
<script src="business-card-collection.js?v=5" defer></script>
<script src="flyers-showcase.js?v=5" defer></script>
</body>

The flyers-showcase.js file intentionally disables the old standalone flyer extension; the combined script handles every category.
3. Commit index.html if changed. After Vercel shows Ready, open https://dream-studio-site.vercel.app/?v=5#flyers and hard refresh (Ctrl+Shift+R).

The seven new original AI-generated WebP images are used as full-screen product covers, introduction images and next-project previews. Existing repository detail artwork and the five business card finish examples are retained. No third-party image import or hotlinks needed. The original homepage, branding, quote backend and unrelated assets are unchanged. Flyers minimum quantity is 200. The images are illustrative mockups, not photos of verified client orders. The interface is an original reference-inspired recreation, not the licensed Montoya template.

Verification: JavaScript syntax checked; all seven new images and five card images included. Browser testing for this revision was blocked by the environment. Existing gallery files are expected to already be present in the original repository. Production deployment not tested.
