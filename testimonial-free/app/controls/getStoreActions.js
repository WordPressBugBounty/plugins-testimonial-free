/**
 * Actions of a store that may not exist on the current screen.
 *
 * Never dispatch() to an optional store directly. Core returns undefined for a
 * missing one, but WordPress.com replaces dispatch() with a tracking wrapper that
 * reads its tracked actions unguarded, so `dispatch( "core/edit-site" )` throws in
 * the post editor — before any `?.` or `|| {}` of ours can apply. select() is not
 * wrapped, so ask it whether the store is there first.
 *
 * @param {Object} registry  Data registry, or anything with its select and dispatch.
 * @param {string} storeName Store name.
 * @return {Object|undefined} The store's actions, undefined when it is not registered.
 */
const getStoreActions = (registry, storeName) =>
	registry.select(storeName) ? registry.dispatch(storeName) : undefined;

export default getStoreActions;
