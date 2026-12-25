import type { TOKEN_DENSITY } from '$stylist/design-token/const/array/density';
import type { RecipeDashboardLayout } from '$stylist/dashboard/interface/recipe/dashboard-layout';

export function createDashboardLayoutState(getProps: () => RecipeDashboardLayout) {
	const props = $derived(getProps());
	// Props with defaults
	const collapsibleSidebar = $derived(props.collapsibleSidebar ?? true);
	const onSidebarToggle = $derived(props.onSidebarToggle);
	const mobileBreakpoint = $derived(props.mobileBreakpoint ?? 'lg');
	const showSidebarToggle = $derived(props.showSidebarToggle ?? true);
	const variant = $derived<(typeof TOKEN_DENSITY)[number]>(props.variant ?? 'default');

	// SlotState
	let isSidebarOpen = $derived(props.sidebarOpen ?? true);
	// The drawer of narrow screens covers the content, so it starts closed.
	let isDrawerOpen = $state(false);

	// Computed
	const variantClasses = $derived(`dashboard-layout__content--${variant}`);

	const sidebarWidthClass = $derived(
		isSidebarOpen ? 'dashboard-layout__sidebar--open' : 'dashboard-layout__sidebar--collapsed'
	);

	// Methods
	function toggleSidebar(): void {
		isSidebarOpen = !isSidebarOpen;
		onSidebarToggle?.(isSidebarOpen);
	}

	function toggleDrawer(): void {
		isDrawerOpen = !isDrawerOpen;
		onSidebarToggle?.(isDrawerOpen);
	}

	// Rest props
	const restProps = $derived.by(() => {
		const {
			class: _class,
			header: _header,
			sidebar: _sidebar,
			sidebarOpen: _sidebarOpen,
			footer: _footer,
			children: _children,
			headerClass: _headerClass,
			sidebarClass: _sidebarClass,
			contentClass: _contentClass,
			footerClass: _footerClass,
			collapsibleSidebar: _collapsibleSidebar,
			onSidebarToggle: _onSidebarToggle,
			mobileBreakpoint: _mobileBreakpoint,
			showSidebarToggle: _showSidebarToggle,
			variant: _variant,
			...rest
		} = props;
		return rest;
	});

	return {
		get isSidebarOpen() {
			return isSidebarOpen;
		},
		get isDrawerOpen() {
			return isDrawerOpen;
		},
		get collapsibleSidebar() {
			return collapsibleSidebar;
		},
		get mobileBreakpoint() {
			return mobileBreakpoint;
		},
		get showSidebarToggle() {
			return showSidebarToggle;
		},
		get variant() {
			return variant;
		},
		get variantClasses() {
			return variantClasses;
		},
		get sidebarWidthClass() {
			return sidebarWidthClass;
		},
		get restProps() {
			return restProps;
		},
		toggleSidebar,
		toggleDrawer
	};
}

export default createDashboardLayoutState;
