import { registerBlockType } from "@wordpress/blocks";

/**
 * Registers a block so its block.json title, description and keywords stay translated.
 *
 * Client settings override the server definition WordPress bootstraps (already
 * translated from the .mo file), so the untranslated block.json strings are left
 * out of the settings. Passing the metadata object keeps a client-translated
 * fallback for a block the server did not register.
 *
 * @param {Object} metadata Imported block.json.
 * @param {Object} settings Block settings (edit, save, icon, …).
 * @return {Object|undefined} The registered block type.
 */
const registerTranslatedBlockType = (metadata, settings) => {
	const clientSettings = Object.fromEntries(
		Object.entries(settings).filter(([key]) => !["title", "description", "keywords"].includes(key))
	);

	return registerBlockType(metadata, clientSettings);
};

export default registerTranslatedBlockType;
