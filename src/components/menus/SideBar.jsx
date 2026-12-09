import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useLocation, useNavigate } from "react-router-dom";
import { useLoginStore } from "../store/loginStore";
import useAuthentication from "../../hooks/useAuthentication";
import logoEcozona from "../../assets/logoEcozona.png";
import {
  LogOut, Building2, Users, ShoppingCart, Truck, Tag, FileInput,
  BarChart3, Cross, ChartBarBig, ChartNoAxesColumnDecreasing, ChevronRight, ChevronLeft,
  Contact, Wallet, UserRound, Store, LayoutGrid, Home as HomeIcon
} from "lucide-react";
import { MdOutlineInventory2, MdOutlineInventory } from "react-icons/md";
import {
  SidebarContainer, TopBar, ToggleButton, NavScroll, SectionLabel, NavItem, NavIconWrap,
  NavLabel, NavBadge, RailDot, Divider, PanelUserWrapper, PanelUser, PanelAvatar, PanelUserText,
  PanelName, PanelRole, PanelUserChevron, PanelUserMenu, PanelLogout, PanelAction, PanelMenuDivider,
  MobileOverlay, BrandLogo, MobileTopBar, MobileProfileButton, MobileBackButton, MobileTopBarTitle,
  MobileTopBarSlot, BranchSlot,
  SheetProfile, SheetAvatar, SheetProfileText, SheetActions, SheetAction, SheetActionIcon, SheetActionText,
} from "../ui/SideBar.styles";
import { Overlay, Dialog, SheetHandle } from "../ui/components/Modal.styles";
import { PillTag } from "../ui/components/Table.styles";
import ConfirmDialog from "../modals/ConfirmDialog";
import { useIsMobile } from "../../hooks/useIsMobile";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { useMobileTopBarStore } from "../../hooks/useMobileTopBar";
import { useBranchStore } from "../store/branchStore";
import BranchSelectorDropdown from "../menus/BranchSelectorDropdown";
import { usePermissions } from "../../hooks/usePermissions";
import { useNotificationStore } from "../store/notificationStore";
import socket from "../../services/SocketIOConnection";
import { notificationToast } from "../../services/toasts";

const ACTIVE_KEY_STORAGE = "sidebarActiveKey";

const Sidebar = ({ expanded, setExpanded }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [activeKey, setActiveKey] = useState(() => {
    try {
      return localStorage.getItem(ACTIVE_KEY_STORAGE) || null;
    } catch {
      return null;
    }
  });
  const location = useLocation();

  // ── Usuario / permisos: deben declararse ANTES de usarse más abajo ──
  const { id: employeeId, fullName, role, location: userLocation } = useLoginStore() || {};
  const { logOut } = useAuthentication();
  const permissions = usePermissions();

  // ── Sucursal: vive en un store global, se elige acá en el Sidebar ──
  const { selectedLocation, setSelectedLocation } = useBranchStore();
  const canChangeLocation = permissions.isAdmin;

  /* Navegación del menú. Antes se sacaba de los hooks de cada pantalla, lo
     que montaba esos hooks acá y descargaba inventario, ventas, clientes,
     etc. en cada carga de la app solo para obtener un navigate(). */
  const goTo = (path) => () => navigate(path);
  const goToHome = goTo("/");
  const goToInventory = goTo("/inventory");
  const goToMargin = goTo("/margin-profit");
  const goToMarginSimulator = goTo("/margin-profit-simulator");
  const goToSucursales = goTo("/sucursales");
  const goToRegiones = goTo("/regiones");
  const goToTrabajadores = goTo("/trabajadores");
  const goToRoles = goTo("/roles");
  const goToSales = goTo("/reports");
  const goToTransfer = goTo("/transfer");
  const goToLines = goTo("/lines");
  const goToInventoryFisico = goTo("/inventory-fisico-valorado");
  const goToInventoryValorado = goTo("/inventory-valorado");
  const goToKardex = goTo("/kardex");
  const goToImportation = goTo("/importation");
  const goToCrosses = goTo("/cross-inventory");
  const goToCustomers = goTo("/customers");
  const goToClosings = goTo("/cash-closings");

  const [closingModalOpen, setClosingModalOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  // En móvil el menú del usuario es una hoja desde abajo; en desktop, el popover
  const isMobile = useIsMobile();
  const sheetOpen = isMobile && menuOpen;
  // En móvil, con el menú lateral abierto la página de atrás no se mueve
  // (así el scroll siempre es del menú). También cubre la hoja del usuario.
  const drawerLocked = isMobile && (expanded || menuOpen);
  useLockBodyScroll(drawerLocked);

  // Al desbloquear, el bloqueo devuelve el scroll a donde estaba. Si mientras
  // tanto se fue a otra página, esa página tiene que empezar arriba.
  const navigatedWhileOpen = useRef(false);
  useEffect(() => {
    if (!drawerLocked && navigatedWhileOpen.current) {
      navigatedWhileOpen.current = false;
      window.scrollTo(0, 0);
    }
  }, [drawerLocked]);

  // Escape cierra la hoja
  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (e) => e.key === "Escape" && !e.defaultPrevented && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheetOpen]);

  // Cerrar sesión siempre pide confirmación (un toque por error no te saca)
  const askLogout = () => {
    setMenuOpen(false);
    setLogoutOpen(true);
  };

  const handleLogout = () => {
    setLogoutOpen(false);
    logOut();
  };

  const handleOpenClosing = () => {
    setMenuOpen(false);
    setClosingModalOpen(true);
  };

  const handleGoToProfile = () => {
    setMenuOpen(false);
    navigate(`/trabajadores/${employeeId}`);
  };

  const hasTransferNotification = useNotificationStore(
    (state) => state.hasTransferNotification,
  );
  const setTransferNotification = useNotificationStore(
    (state) => state.setTransferNotification,
  );

  /* Aviso de transferencias para toda la app (el Sidebar está siempre montado) */
  useEffect(() => {
    const onTransfer = (mensaje) => {
      notificationToast(mensaje);
      setTransferNotification(true);
    };
    socket.on("transfer", onTransfer);
    return () => {
      socket.off("transfer", onTransfer);
    };
  }, [setTransferNotification]);

  const clearTransferNotification = useNotificationStore(
    (state) => state.clearTransferNotification,
  );

  const initials = fullName
    ? fullName
      .trim()
      .split(" ")
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join("")
    : "?";

  // ── Estructura de navegación agrupada por sección ──
  const sections = [
    {
      label: "General",
      items: [
        {
          key: "inicio",
          icon: HomeIcon,
          label: "Inicio",
          onClick: goToHome,
          show: permissions.canViewHome,
          paths: ["/"],
        },
      ],
    },
    {
      label: "Inventario",
      items: [
        {
          key: "inventario",
          icon: MdOutlineInventory2,
          label: "Inventario",
          onClick: goToInventory,
          show: true,
          paths: ["/inventory"],
        },
        {
          key: "inventario-valorado",
          icon: MdOutlineInventory,
          label: "Inventario Valorado",
          onClick: goToInventoryValorado,
          show: permissions.canManageInventaryFisico,
          paths: ["/inventory-valorado"],
        },
        {
          key: "inventario-fisico-valorado",
          icon: MdOutlineInventory,
          label: "Inventario FV",
          onClick: goToInventoryFisico,
          show: permissions.canManageInventaryFisico,
          paths: ["/inventory-fisico-valorado"],
        },
        {
          key: "ajuste-inventario",
          icon: Cross,
          label: "Ajuste de inventario",
          onClick: goToCrosses,
          show: permissions.canManageTransfers,
          paths: ["/cross-inventory"],
        },
        {
          key: "transferencias",
          icon: Truck,
          label: "Transferencias",
          onClick: () => {
            clearTransferNotification();
            goToTransfer();
          },
          show: permissions.canManageTransfers,
          badge: hasTransferNotification ? "nueva" : null,
          dot: hasTransferNotification,
          paths: ["/transfer"],
        },
        {
          key: "marcas",
          title: "Marcas", // nombre corto para la barra superior en móvil
          icon: Tag,
          label: "Administrar marcas",
          onClick: goToLines,
          show: permissions.canManageLines,
          paths: ["/lines"],
        },
        {
          key: "importaciones",
          icon: FileInput,
          label: "Importaciones",
          onClick: goToImportation,
          show: permissions.canManageImportation,
          paths: ["/importation", "/new-importation", "/edit-importation"],
        },
      ],
    },
    {
      label: "Ventas y análisis",
      items: [
        {
          key: "ventas",
          icon: ShoppingCart,
          label: "Notas de entrega",
          onClick: goToSales,
          show: permissions.canManageSales,
          paths: ["/reports"],
        },
        /*{
          key: "cotizaciones",
          icon: FileText,
          label: "Cotizaciones",
          onClick: goToQuotations,
          show: permissions.canManageQuotations,
          paths: ["/quotations"],
        }, */
        /*{
          key: "venta-anticipo",
          icon: CreditCard,
          label: "Venta Anticipo",
          onClick: goToAdvances,
          show: permissions.canManageAdvances,
          paths: ["/advances"],
        }, */
        {
          key: "matriz-ventas",
          icon: BarChart3,
          label: "Matriz de ventas",
          onClick: goToKardex,
          show: permissions.canManageKardex,
          paths: ["/kardex"],
        },
        {
          key: "margenes",
          title: "Márgenes y utilidades",
          icon: ChartBarBig,
          label: "Margenes y utilidades",
          onClick: goToMargin,
          show: permissions.canManageUtil,
          paths: ["/margin-profit"],
        },
        {
          key: "proyecciones",
          icon: ChartNoAxesColumnDecreasing,
          label: "Proyecciones",
          onClick: goToMarginSimulator,
          show: permissions.canManageUtil,
          paths: ["/margin-profit-simulator"],
        },
        {
          key: "matriz-bcg",
          icon: LayoutGrid,
          label: "Matriz BCG",
          onClick: () => navigate("/bcg-matrix"),
          show: permissions.canManageUtil,
          paths: ["/bcg-matrix"],
        },
        {
          key: "cierres-caja",
          icon: Wallet,
          label: "Cierres de caja",
          onClick: goToClosings,
          show: permissions.canManageSales,
          paths: ["/cash-closings"],
        },
      ],
    },
    {
      label: "Administración",
      items: [
        {
          key: "sucursales",
          title: "Sucursales",
          icon: Building2,
          label: "Administrar sucursales",
          onClick: goToSucursales,
          show: permissions.canManageBranches,
          paths: ["/sucursales"],
        },
        {
          key: "regiones",
          title: "Regiones",
          icon: Building2,
          label: "Administrar regiones",
          onClick: goToRegiones,
          show: permissions.canManageBranches,
          paths: ["/regiones"],
        },
        {
          key: "trabajadores",
          title: "Trabajadores",
          icon: Users,
          label: "Administrar trabajadores",
          onClick: goToTrabajadores,
          show: permissions.canManageEmployees,
          paths: ["/trabajadores"],
        },
        {
          key: "roles",
          title: "Roles",
          icon: Users,
          label: "Administrar roles",
          onClick: goToRoles,
          show: permissions.canManageRoles,
          paths: ["/roles"],
        },
        {
          key: "clientes",
          icon: Contact,
          label: "Clientes",
          onClick: goToCustomers,
          show: permissions.canManageCustomers,
          paths: ["/customers"],
        }
      ],
    },
  ]

    .map((section) => ({
      ...section,
      items: section.items.filter((item) => item.show),
    }))
    .filter((section) => section.items.length > 0);

  const allItems = sections.flatMap((s) => s.items);

  // ── Barra superior en móvil ──
  // Título: el que pida la página (useMobileTopBar) o el de la sección activa
  const topBar = useMobileTopBarStore();
  const activeItem = allItems.find((item) => item.key === activeKey);
  const topBarTitle = topBar.title || activeItem?.title || activeItem?.label || "Ecozona";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  // En listas el subtítulo aparece al bajar; en detalles (con volver) o con pinSubtitle, siempre
  const topBarSubtitle =
    topBar.subtitle && (topBar.onBack || topBar.pinSubtitle || scrolled) ? topBar.subtitle : null;


  // ── Slide para mobile ──
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let tracking = false;

    const handleTouchStart = (e) => {
      const touch = e.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      tracking = startX <= window.innerWidth / 4; // zona = 1/4 de la pantalla
    };

    const handleTouchMove = (e) => {
      if (!tracking || expanded) return;
      const touch = e.touches[0];
      const deltaX = touch.clientX - startX;
      const deltaY = Math.abs(touch.clientY - startY);

      // Solo interceptamos si es claramente horizontal hacia la derecha,
      // para no robarle el gesto a un scroll vertical o a un swipe
      // horizontal de otro componente (ej. FilterRow)
      if (deltaX > 10 && deltaY < 30) {
        e.preventDefault();
      }
    };

    const handleTouchEnd = (e) => {
      if (!tracking || expanded) return;
      tracking = false;

      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - startX;
      const deltaY = Math.abs(touch.clientY - startY);

      if (deltaX > 60 && deltaY < 50) {
        setExpanded(true);
      }
    };

    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("touchmove", handleTouchMove, { passive: false });
    document.addEventListener("touchend", handleTouchEnd);
    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [expanded]);

  // ── Sincroniza el item activo con la ruta actual ──
  useEffect(() => {
    if (allItems.length === 0) return;

    const match = allItems.find((item) =>
      item.paths?.some(
        (p) => location.pathname === p || location.pathname.startsWith(`${p}/`),
      ),
    );

    if (match) {
      setActiveKey(match.key);
      return;
    }
    const validKeys = allItems.map((item) => item.key);
    if (!activeKey || !validKeys.includes(activeKey)) {
      setActiveKey(allItems[0].key);
    }
  }, [location.pathname, allItems.map((i) => i.key).join(",")]);

  // ── Cierra el drawer en mobile cada vez que cambia de página ──
  // (en desktop el sidebar no colapsa solo al navegar, es intencional)
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) {
      if (expanded || menuOpen) navigatedWhileOpen.current = true;
      setExpanded(false);
      setMenuOpen(false);
    }
  }, [location.pathname]);

  const handleNavClick = (item) => {
    item.onClick();
    setActiveKey(item.key);
    try {
      localStorage.setItem(ACTIVE_KEY_STORAGE, item.key);
    } catch {
      // noop
    }
    setMenuOpen(false);
  };

  const closeAll = () => {
    setExpanded(false);
    setMenuOpen(false);
  };

  return (
    <>
      <MobileTopBar $scrolled={scrolled}>
        {topBar.onBack ? (
          <MobileBackButton type="button" onClick={topBar.onBack} aria-label="Volver">
            <ChevronLeft size={20} />
          </MobileBackButton>
        ) : (
          <MobileProfileButton onClick={() => setExpanded(true)} aria-label="Abrir menú">
            {initials}
            {hasTransferNotification && <RailDot />}
          </MobileProfileButton>
        )}
        <MobileTopBarTitle>
          <strong>{topBarTitle}</strong>
          {topBarSubtitle && <small>{topBarSubtitle}</small>}
        </MobileTopBarTitle>
        <MobileTopBarSlot id="mobile-topbar-slot" />
      </MobileTopBar>

      {expanded && <MobileOverlay onClick={closeAll} />}

      <SidebarContainer $expanded={expanded}>
        <TopBar $expanded={expanded}>
          {expanded && (
            <BrandLogo
              src={logoEcozona}
              alt="Ecozona"
            />
          )}
          <ToggleButton
            $expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? "Colapsar menú" : "Expandir menú"}
          >
            <ChevronRight size={20} />
          </ToggleButton>
        </TopBar>

        {expanded && (
          <BranchSlot>
            <BranchSelectorDropdown
              selectedLocation={selectedLocation}
              onSelect={setSelectedLocation}
              canChange={canChangeLocation}
              includeGeneral
              fallbackLabel="Sucursal"
              variant="sidebar"
            />
          </BranchSlot>
        )}

        {/* ── Un solo listado: ícono y texto siempre en el mismo botón ── */}
        <NavScroll>
          {sections.map((section, i) => (
            <div key={section.label}>
              {i > 0 && <Divider />}
              <SectionLabel $expanded={expanded}>{section.label}</SectionLabel>
              {section.items.map((item) => {
                const isActive = item.key === activeKey;
                return (
                  <NavItem
                    key={item.key}
                    $active={isActive}
                    $expanded={expanded}
                    title={!expanded ? item.label : undefined}
                    onClick={() => handleNavClick(item)}
                  >
                    <NavIconWrap $active={isActive}>
                      <item.icon size={18} />
                    </NavIconWrap>
                    <NavLabel $expanded={expanded}>{item.label}</NavLabel>
                    {item.badge && expanded && (
                      <NavBadge $expanded={expanded}>{item.badge}</NavBadge>
                    )}
                    {item.dot && !expanded && <RailDot />}
                  </NavItem>
                );
              })}
            </div>
          ))}
        </NavScroll>

        {/* ── Usuario abajo: al hacer clic aparece "Cerrar sesión" ── */}
        <PanelUserWrapper $expanded={expanded}>
          {/* desktop: popover arriba de la tarjeta (en móvil va la hoja de abajo) */}
          {menuOpen && !isMobile && (
            <PanelUserMenu>
              <PanelAction onClick={handleGoToProfile}>
                <UserRound size={16} />
                <span>Ver perfil</span>
              </PanelAction>
              {permissions.canSell && (
                <PanelAction onClick={handleOpenClosing}>
                  <Wallet size={16} />
                  <span>Cerrar caja</span>
                </PanelAction>
              )}
              <PanelMenuDivider />
              <PanelLogout onClick={askLogout}>
                <LogOut size={16} />
                <span>Cerrar sesión</span>
              </PanelLogout>
            </PanelUserMenu>
          )}
          <PanelUser
            $open={menuOpen}
            $expanded={expanded}
            onClick={() => {
              if (!expanded) {
                setExpanded(true);
                return;
              }
              setMenuOpen((prev) => !prev);
            }}
            aria-label="Opciones de usuario"
          >
            <PanelAvatar>
              {initials}
              {hasTransferNotification && !expanded && <RailDot />}
            </PanelAvatar>
            <PanelUserText $expanded={expanded}>
              <PanelName>{fullName}</PanelName>
              <PanelRole>{role}</PanelRole>
            </PanelUserText>
            <PanelUserChevron $open={menuOpen} $expanded={expanded}>
              <ChevronRight size={16} style={{ transform: "rotate(-90deg)" }} />
            </PanelUserChevron>
          </PanelUser>
        </PanelUserWrapper>
      </SidebarContainer>
      {/* ── Móvil: menú del usuario como hoja desde abajo ── */}
      {sheetOpen &&
        createPortal(
          <Overlay $sheet onMouseDown={(e) => e.target === e.currentTarget && setMenuOpen(false)}>
            <Dialog $sheet role="dialog" aria-modal="true" aria-label="Opciones de usuario">
              <SheetHandle aria-hidden="true" />

              <SheetProfile>
                <SheetAvatar aria-hidden="true">{initials}</SheetAvatar>
                <SheetProfileText>
                  <strong>{fullName}</strong>
                  {role && <span>{role}</span>}
                  {userLocation?.name && (
                    <PillTag>
                      <Store size={14} aria-hidden="true" />
                      {userLocation.name}
                    </PillTag>
                  )}
                </SheetProfileText>
              </SheetProfile>

              <SheetActions>
                <SheetAction type="button" onClick={handleGoToProfile}>
                  <SheetActionIcon aria-hidden="true">
                    <UserRound size={20} />
                  </SheetActionIcon>
                  <SheetActionText>
                    <strong>Ver perfil</strong>
                    <small>Tus datos y tus ventas</small>
                  </SheetActionText>
                  <ChevronRight size={18} aria-hidden="true" />
                </SheetAction>
                {permissions.canSell && (
                  <SheetAction type="button" onClick={handleOpenClosing}>
                    <SheetActionIcon $tone="teal" aria-hidden="true">
                      <Wallet size={20} />
                    </SheetActionIcon>
                    <SheetActionText>
                      <strong>Cerrar caja</strong>
                      <small>Entregar lo vendido al tesorero</small>
                    </SheetActionText>
                    <ChevronRight size={18} aria-hidden="true" />
                  </SheetAction>
                )}
              </SheetActions>

              <SheetActions $separated>
                <SheetAction type="button" $danger onClick={askLogout}>
                  <SheetActionIcon $tone="danger" aria-hidden="true">
                    <LogOut size={20} />
                  </SheetActionIcon>
                  <SheetActionText>
                    <strong>Cerrar sesión</strong>
                    <small>Tendrás que volver a ingresar</small>
                  </SheetActionText>
                </SheetAction>
              </SheetActions>
            </Dialog>
          </Overlay>,
          document.body,
        )}

      <ConfirmDialog
        open={logoutOpen}
        tone="danger"
        icon={LogOut}
        title="¿Cerrar sesión?"
        message="Vas a salir de Ecozona en este dispositivo."
        confirmText="Cerrar sesión"
        cancelText="Cancelar"
        onClose={() => setLogoutOpen(false)}
        onConfirm={handleLogout}
      />
    </>
  );
};

export default Sidebar;