import type { TOKEN_DENSITY } from '$stylist/layout/const/array/density';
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

	// Computed
	const variantClasses = $derived(
		{
			default: 'p-4',
			compact: 'p-2',
			spacious: 'p-6'
		}[variant]
	);

	const sidebarWidthClass = $derived(isSidebarOpen ? 'w-64' : 'w-16');

	// Methods
	function toggleSidebar(): void {
		isSidebarOpen = !isSidebarOpen;
		onSidebarToggle?.(isSidebarOpen);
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
		toggleSidebar
	};
}

export default createDashboardLayoutState;
