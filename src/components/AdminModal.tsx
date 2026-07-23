import React, { useState, useEffect } from "react";
import { X, Lock, Eye, EyeOff, ShieldAlert, BadgePlus, Trash2, Globe, Sparkles, LogOut, Check, ArrowRight, MapPin, UploadCloud, Pencil, Calendar, MessageSquare, UserPlus, Users } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { ShowcaseProperty, DEFAULT_PROPERTIES } from "./Showcase";

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRefreshShowcase: () => void;
}

const PRESET_PHOTOS = [
  { label: "Modern Townhouse", url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80" },
  { label: "Contemporary London Suite", url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80" },
  { label: "High Yield Brick HMO", url: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80" },
  { label: "Modern Luxury Apartment", url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80" },
  { label: "Suburban UK Terrace", url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" }
];

export interface AdminUser {
  id: string;
  username: string;
  type: "local" | "google";
  password?: string;
  createdAt: string;
}

const DEFAULT_ADMIN_USERS: AdminUser[] = [
  {
    id: "user-1",
    username: "admin@prospera.com",
    type: "local",
    password: "@Prospera2026#",
    createdAt: new Date().toLocaleDateString()
  },
  {
    id: "user-2",
    username: "administracao.prospera@gmail.com",
    type: "google",
    createdAt: new Date().toLocaleDateString()
  },
  {
    id: "user-3",
    username: "felipetech.d@gmail.com",
    type: "google",
    createdAt: new Date().toLocaleDateString()
  }
];

export default function AdminModal({ isOpen, onClose, onRefreshShowcase }: AdminModalProps) {
  const { language } = useLanguage();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeUserEmail, setActiveUserEmail] = useState("admin@prospera.com");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [properties, setProperties] = useState<ShowcaseProperty[]>([]);

  // Insertion / Editing State
  const [editingPropertyId, setEditingPropertyId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [photoUrl, setPhotoUrl] = useState(PRESET_PHOTOS[0].url);
  const [propertyLink, setPropertyLink] = useState("https://www.rightmove.co.uk");
  const [strategy, setStrategy] = useState<"BTL" | "HMO" | "FLIP">("BTL");
  const [price, setPrice] = useState("£150,000");
  const [expectedYield, setExpectedYield] = useState("8.5% p.a.");
  const [description, setDescription] = useState("");
  const [addSuccess, setAddSuccess] = useState(false);
  const [calendarUrl, setCalendarUrl] = useState("https://plataforma.felipedamasceno.com.br/agendar/ea94e34f7d570e45");
  const [saveCalendarSuccess, setSaveCalendarSuccess] = useState(false);
  const [heroImageFile, setHeroImageFile] = useState<string | null>(null);
  const [heroLocalFileName, setHeroLocalFileName] = useState("");
  const [heroDragging, setHeroDragging] = useState(false);
  const [saveHeroSuccess, setSaveHeroSuccess] = useState(false);
  const [heroLeftImageFile, setHeroLeftImageFile] = useState<string | null>(null);
  const [heroLeftLocalFileName, setHeroLeftLocalFileName] = useState("");
  const [heroLeftDragging, setHeroLeftDragging] = useState(false);
  const [saveHeroLeftSuccess, setSaveHeroLeftSuccess] = useState(false);
  const [webLayout, setWebLayout] = useState("split");
  const [mobileLayout, setMobileLayout] = useState("right");
  const [saveLayoutSuccess, setSaveLayoutSuccess] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("https://wa.me/447452818170");
  const [saveWhatsappSuccess, setSaveWhatsappSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<"properties" | "background" | "contact" | "users">("properties");
  const [showGoogleMock, setShowGoogleMock] = useState(false);
  const [mockGoogleEmail, setMockGoogleEmail] = useState("");
  const [googleError, setGoogleError] = useState("");

  // Users management states
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newUserType, setNewUserType] = useState<"local" | "google">("local");
  const [userError, setUserError] = useState("");
  const [userSuccess, setUserSuccess] = useState(false);
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});

  // Computer Upload & Drag State
  const [isDragging, setIsDragging] = useState(false);
  const [localFileName, setLocalFileName] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
  };

  const compressAndResizeImage = (
    file: File,
    maxWidth: number,
    maxHeight: number,
    callback: (base64: string) => void
  ) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.75);
          callback(dataUrl);
        } else {
          callback(event.target?.result as string);
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const processSelectedFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert(language === "PT" ? "Por favor selecione uma imagem válida." : "Please select a valid image file.");
      return;
    }
    
    compressAndResizeImage(file, 800, 600, (base64) => {
      setPhotoUrl(base64);
      setLocalFileName(file.name);
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
  };

  // Check login session and load users
  useEffect(() => {
    try {
      const savedAuth = sessionStorage.getItem("prospera_admin_logged");
      if (savedAuth === "true") {
        setIsLoggedIn(true);
        const savedEmail = sessionStorage.getItem("prospera_admin_email");
        if (savedEmail) {
          setActiveUserEmail(savedEmail);
        }
      }
    } catch (_) {}

    try {
      const stored = localStorage.getItem("prospera_admin_users");
      if (stored) {
        setAdminUsers(JSON.parse(stored));
      } else {
        localStorage.setItem("prospera_admin_users", JSON.stringify(DEFAULT_ADMIN_USERS));
        setAdminUsers(DEFAULT_ADMIN_USERS);
      }
    } catch (_) {}
  }, []);

  // Fetch properties currently in storage
  useEffect(() => {
    if (isLoggedIn) {
      loadStoredProperties();
      loadCalendarUrl();
      loadHeroBgImage();
      loadWhatsappUrl();
    }
  }, [isLoggedIn]);

  const loadStoredProperties = () => {
    try {
      const stored = localStorage.getItem("prospera_properties");
      if (stored) {
        setProperties(JSON.parse(stored));
      } else {
        setProperties(DEFAULT_PROPERTIES);
      }
    } catch (_) {}
  };

  const loadCalendarUrl = () => {
    try {
      const stored = localStorage.getItem("prospera_calendar_url");
      if (stored) {
        setCalendarUrl(stored);
      } else {
        setCalendarUrl("https://plataforma.felipedamasceno.com.br/agendar/ea94e34f7d570e45");
      }
    } catch (_) {}
  };

  const loadHeroBgImage = () => {
    try {
      const storedRight = localStorage.getItem("prospera_hero_bg_image");
      if (storedRight) {
        setHeroImageFile(storedRight);
      } else {
        setHeroImageFile(null);
      }

      const storedLeft = localStorage.getItem("prospera_hero_left_image");
      if (storedLeft) {
        setHeroLeftImageFile(storedLeft);
      } else {
        setHeroLeftImageFile(null);
      }

      const storedWebLayout = localStorage.getItem("prospera_hero_web_layout");
      setWebLayout(storedWebLayout || "split");

      const storedMobileLayout = localStorage.getItem("prospera_hero_mobile_layout");
      setMobileLayout(storedMobileLayout || "right");
    } catch (_) {}
  };

  const handleSaveCalendarUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!calendarUrl) {
      alert(language === "PT" ? "Por favor insira um link válido." : "Please enter a valid link.");
      return;
    }
    try {
      localStorage.setItem("prospera_calendar_url", calendarUrl);
      setSaveCalendarSuccess(true);
      onRefreshShowcase();
      setTimeout(() => setSaveCalendarSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveLayoutSettings = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem("prospera_hero_web_layout", webLayout);
      localStorage.setItem("prospera_hero_mobile_layout", mobileLayout);
      setSaveLayoutSuccess(true);
      onRefreshShowcase();
      setTimeout(() => setSaveLayoutSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    }
  };

  const loadWhatsappUrl = () => {
    try {
      const stored = localStorage.getItem("prospera_whatsapp_url");
      if (stored) {
        setWhatsappUrl(stored);
      } else {
        setWhatsappUrl("https://wa.me/447452818170");
      }
    } catch (_) {}
  };

  const handleSaveWhatsappUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!whatsappUrl) {
      alert(language === "PT" ? "Por favor insira um link válido." : "Please enter a valid link.");
      return;
    }
    try {
      localStorage.setItem("prospera_whatsapp_url", whatsappUrl);
      setSaveWhatsappSuccess(true);
      onRefreshShowcase();
      setTimeout(() => setSaveWhatsappSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleHeroFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processHeroFile(file);
    }
  };

  const processHeroFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert(language === "PT" ? "Por favor selecione uma imagem válida." : "Please select a valid image file.");
      return;
    }
    
    compressAndResizeImage(file, 1200, 1200, (base64) => {
      setHeroImageFile(base64);
      setHeroLocalFileName(file.name);
    });
  };

  const handleHeroDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setHeroDragging(true);
  };

  const handleHeroDragLeave = () => {
    setHeroDragging(false);
  };

  const handleHeroDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setHeroDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processHeroFile(file);
    }
  };

  const handleSaveHeroImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroImageFile) {
      alert(language === "PT" ? "Nenhuma imagem selecionada." : "No image selected.");
      return;
    }
    try {
      localStorage.setItem("prospera_hero_bg_image", heroImageFile);
      setSaveHeroSuccess(true);
      onRefreshShowcase();
      setTimeout(() => setSaveHeroSuccess(false), 3000);
    } catch (e) {
      console.error(e);
      alert(language === "PT" ? "Erro ao salvar no storage (imagem muito grande)." : "Error saving to storage.");
    }
  };

  const handleResetHeroImage = () => {
    try {
      localStorage.removeItem("prospera_hero_bg_image");
      setHeroImageFile(null);
      setHeroLocalFileName("");
      setSaveHeroSuccess(true);
      onRefreshShowcase();
      setTimeout(() => setSaveHeroSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleHeroLeftFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processHeroLeftFile(file);
    }
  };

  const processHeroLeftFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert(language === "PT" ? "Por favor selecione uma imagem válida." : "Please select a valid image file.");
      return;
    }
    
    compressAndResizeImage(file, 1200, 1200, (base64) => {
      setHeroLeftImageFile(base64);
      setHeroLeftLocalFileName(file.name);
    });
  };

  const handleHeroLeftDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setHeroLeftDragging(true);
  };

  const handleHeroLeftDragLeave = () => {
    setHeroLeftDragging(false);
  };

  const handleHeroLeftDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setHeroLeftDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processHeroLeftFile(file);
    }
  };

  const handleSaveHeroLeftImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroLeftImageFile) {
      alert(language === "PT" ? "Nenhuma imagem selecionada." : "No image selected.");
      return;
    }
    try {
      localStorage.setItem("prospera_hero_left_image", heroLeftImageFile);
      setSaveHeroLeftSuccess(true);
      onRefreshShowcase();
      setTimeout(() => setSaveHeroLeftSuccess(false), 3000);
    } catch (e) {
      console.error(e);
      alert(language === "PT" ? "Erro ao salvar no storage (imagem muito grande)." : "Error saving to storage.");
    }
  };

  const handleResetHeroLeftImage = () => {
    try {
      localStorage.removeItem("prospera_hero_left_image");
      setHeroLeftImageFile(null);
      setHeroLeftLocalFileName("");
      setSaveHeroLeftSuccess(true);
      onRefreshShowcase();
      setTimeout(() => setSaveHeroLeftSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    }
  };

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const userClean = username.trim().toLowerCase();

    // Check for both 'admin' shortcut and actual name in list
    const foundUser = adminUsers.find(u => {
      const uName = u.username.toLowerCase();
      return uName === userClean || (userClean === "admin" && uName === "admin@prospera.com");
    });

    if (foundUser) {
      if (foundUser.type === "google") {
        setErrorMsg(
          language === "PT"
            ? "Esta conta requer autenticação com o Google. Clique no botão 'Entrar com o Google' abaixo."
            : "This account requires Google Authentication. Please use the 'Sign in with Google' button below."
        );
      } else if (foundUser.password?.trim() === password.trim()) {
        setIsLoggedIn(true);
        setActiveUserEmail(foundUser.username);
        try {
          sessionStorage.setItem("prospera_admin_logged", "true");
          sessionStorage.setItem("prospera_admin_email", foundUser.username);
        } catch (_) {}
      } else {
        setErrorMsg(language === "PT" ? "Usuário ou senha incorretos." : "Incorrect username or password.");
      }
    } else {
      setErrorMsg(language === "PT" ? "Usuário ou senha incorretos." : "Incorrect username or password.");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveUserEmail("admin@prospera.com");
    try {
      sessionStorage.removeItem("prospera_admin_logged");
      sessionStorage.removeItem("prospera_admin_email");
    } catch (_) {}
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    setUserError("");
    setUserSuccess(false);

    const usernameClean = newUsername.trim().toLowerCase();
    if (!usernameClean) {
      setUserError(language === "PT" ? "O nome de usuário ou e-mail é obrigatório." : "Username or email is required.");
      return;
    }

    // Verify duplication
    if (adminUsers.some((u) => u.username.toLowerCase() === usernameClean)) {
      setUserError(language === "PT" ? "Este usuário ou e-mail já está cadastrado." : "This user or email is already registered.");
      return;
    }

    if (newUserType === "local" && !newPassword) {
      setUserError(language === "PT" ? "A senha é obrigatória para logins locais." : "Password is required for local logins.");
      return;
    }

    const newUser: AdminUser = {
      id: "user-" + Date.now(),
      username: usernameClean,
      type: newUserType,
      password: newUserType === "local" ? newPassword.trim() : undefined,
      createdAt: new Date().toLocaleDateString()
    };

    try {
      const updated = [...adminUsers, newUser];
      localStorage.setItem("prospera_admin_users", JSON.stringify(updated));
      setAdminUsers(updated);
      setNewUsername("");
      setNewPassword("");
      setUserSuccess(true);
      setTimeout(() => setUserSuccess(false), 3000);
    } catch (_) {
      setUserError(language === "PT" ? "Erro ao salvar usuário no storage." : "Error saving user to storage.");
    }
  };

  const handleDeleteUser = (id: string) => {
    if (adminUsers.length <= 1) {
      alert(language === "PT" ? "Não é possível excluir o último usuário ativo." : "Cannot delete the last remaining active user.");
      return;
    }

    if (window.confirm(language === "PT" ? "Tem certeza que deseja excluir este usuário?" : "Are you sure you want to delete this user?")) {
      try {
        const filtered = adminUsers.filter((u) => u.id !== id);
        localStorage.setItem("prospera_admin_users", JSON.stringify(filtered));
        setAdminUsers(filtered);
      } catch (_) {}
    }
  };

  const togglePasswordVisibility = (userId: string) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };

  const handleDeleteProperty = (id: string) => {
    try {
      const filtered = properties.filter((p) => p.id !== id);
      localStorage.setItem("prospera_properties", JSON.stringify(filtered));
      setProperties(filtered);
      if (editingPropertyId === id) {
        handleCancelEdit();
      }
      onRefreshShowcase();
    } catch (e) {
      console.error(e);
    }
  };

  const handleResetDefaults = () => {
    try {
      localStorage.setItem("prospera_properties", JSON.stringify(DEFAULT_PROPERTIES));
      setProperties(DEFAULT_PROPERTIES);
      handleCancelEdit();
      onRefreshShowcase();
    } catch (e) {
      console.error(e);
    }
  };

  const handleEditPropertyClick = (property: ShowcaseProperty) => {
    setEditingPropertyId(property.id);
    setTitle(property.title);
    setLocation(property.location);
    setPhotoUrl(property.image || PRESET_PHOTOS[0].url);
    setPropertyLink(property.link || "https://www.rightmove.co.uk");
    setStrategy(property.strategy || "BTL");
    setPrice(property.price || "£150,000");
    setExpectedYield(property.expectedYield || "8.5% p.a.");
    setDescription(property.description || "");
    setLocalFileName("");
  };

  const handleCancelEdit = () => {
    setEditingPropertyId(null);
    setTitle("");
    setLocation("");
    setPhotoUrl(PRESET_PHOTOS[0].url);
    setPropertyLink("https://www.rightmove.co.uk");
    setStrategy("BTL");
    setPrice("£150,000");
    setExpectedYield("8.5% p.a.");
    setDescription("");
    setLocalFileName("");
  };

  const handleAddProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location || !propertyLink) {
      alert(language === "PT" ? "Por favor preencha os campos obrigatórios." : "Please fill in required fields.");
      return;
    }

    try {
      let cleanProperties: ShowcaseProperty[];

      if (editingPropertyId) {
        cleanProperties = properties.map((p) => {
          if (p.id === editingPropertyId) {
            return {
              ...p,
              title,
              location,
              image: photoUrl || "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
              link: propertyLink,
              strategy,
              price: price || "Verificar",
              expectedYield: expectedYield || "N/A",
              description: description || ""
            };
          }
          return p;
        });
      } else {
        const newProperty: ShowcaseProperty = {
          id: "prop-" + Date.now(),
          title,
          location,
          image: photoUrl || "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
          link: propertyLink,
          strategy,
          price: price || "Verificar",
          expectedYield: expectedYield || "N/A",
          description: description || ""
        };
        cleanProperties = [...properties, newProperty];
      }

      localStorage.setItem("prospera_properties", JSON.stringify(cleanProperties));
      setProperties(cleanProperties);
      onRefreshShowcase();

      // Clear Form and notify user
      setTitle("");
      setLocation("");
      setPhotoUrl(PRESET_PHOTOS[0].url);
      setPropertyLink("https://www.rightmove.co.uk");
      setStrategy("BTL");
      setPrice("£150,000");
      setExpectedYield("8.5% p.a.");
      setDescription("");
      setLocalFileName("");
      setEditingPropertyId(null);
      setAddSuccess(true);
      setTimeout(() => setAddSuccess(false), 3000);
    } catch (e) {
      console.error("Failed to save property", e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 md:p-10 bg-brand-black/95 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-4xl bg-[#0b0b0b] border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(242,200,17,0.06)] overflow-hidden flex flex-col my-4 sm:my-8 md:my-16">
        
        {/* Modal Header */}
        <div className="sticky top-0 z-30 flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#0b0b0b]/95 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-yellow/10 border border-brand-yellow/25 flex items-center justify-center text-brand-yellow">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-black text-white text-base tracking-wider uppercase">
                {language === "PT" ? "PORTAL ADMINISTRADOR" : "ADMIN PORTAL"}
              </h3>
              <p className="text-[10px] text-gray-500 font-mono">PROSPERA CAPITAL MANAGEMENT</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-brand-yellow/30 hover:border-brand-yellow text-brand-yellow hover:bg-brand-yellow hover:text-brand-black transition-all font-bold text-xs cursor-pointer"
            title={language === "PT" ? "Voltar para o Site" : "Return to Site"}
            id="close-admin-modal"
          >
            <X className="w-3.5 h-3.5" />
            <span className="uppercase text-[10px] tracking-widest">{language === "PT" ? "Voltar para o Site" : "Return to Site"}</span>
          </button>
        </div>

        {/* Modal Content */}
        {!isLoggedIn ? (
          /* LOGIN VIEW */
          <div className="p-8 sm:p-12 max-w-md mx-auto w-full space-y-8">
            <div className="text-center space-y-2">
              <h4 className="font-display font-black text-xl text-white tracking-tight uppercase">
                {language === "PT" ? "Autenticação Necessária" : "Authentication Required"}
              </h4>
              <p className="text-xs text-gray-400">
                {language === "PT" 
                  ? "Acesse o painel central da Prospera para administrar a vitrine de oportunidades imobiliárias."
                  : "Access Prospera management panel to insert and delete premium active properties."}
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              {errorMsg && (
                <div className="p-3 text-xs bg-red-950/40 border border-red-500/20 text-red-400 rounded-lg text-center font-semibold">
                  {errorMsg}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block">
                  {language === "PT" ? "Usuário ou E-mail" : "Username or Email"}
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 bg-brand-gray/30 rounded-xl border border-white/10 text-white font-mono text-sm focus:border-brand-yellow outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5 relative">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block">
                  {language === "PT" ? "Senha" : "Password"}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-4 pr-10 py-3 bg-brand-gray/30 rounded-xl border border-white/10 text-white font-mono text-sm focus:border-brand-yellow outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-brand-yellow hover:bg-brand-yellow/90 text-brand-black text-xs font-black tracking-widest rounded-xl uppercase flex items-center justify-center gap-2 transition-all mt-6"
              >
                <span>{language === "PT" ? "AUTENTICAR PORTAL" : "ENTER ADMIN PANEL"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>



              {/* Divider */}
              <div className="flex items-center my-4">
                <div className="flex-grow border-t border-white/10"></div>
                <span className="mx-4 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                  {language === "PT" ? "Ou" : "Or"}
                </span>
                <div className="flex-grow border-t border-white/10"></div>
              </div>

              {/* Google Sign In Button */}
              <button
                type="button"
                onClick={() => {
                  setGoogleError("");
                  setMockGoogleEmail("");
                  setShowGoogleMock(true);
                }}
                className="w-full py-3.5 bg-white hover:bg-white/95 text-gray-900 font-extrabold text-xs tracking-wider rounded-xl transition-all flex items-center justify-center gap-3 cursor-pointer shadow-md hover:scale-[1.01] active:scale-[0.99] font-sans"
              >
                <svg className="w-4.5 h-4.5" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.64 14.99 1 12 1 7.35 1 3.37 3.65 1.39 7.5l3.92 3.04c.95-2.85 3.62-5.5 6.69-5.5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.76 2.91c2.2-2.03 3.67-5.02 3.67-8.64z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.31 10.54c-.24-.72-.37-1.5-.37-2.29s.13-1.57.37-2.29L1.39 2.92C.5 4.7.01 6.78.01 9s.49 4.3 1.38 6.08l3.92-3.54z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3.24 0 5.97-1.08 7.96-2.91l-3.76-2.91c-1.1.74-2.5 1.18-4.2 1.18-3.07 0-5.74-2.65-6.69-5.5L1.39 16.4c1.98 3.85 5.96 6.6 10.61 6.6z"
                  />
                </svg>
                <span>{language === "PT" ? "Entrar com o Google" : "Sign in with Google"}</span>
              </button>
            </form>
          </div>
        ) : (
          /* LOGGED IN ADMINISTRATIVE DASHBOARD */
          <div className="p-6 sm:p-8 space-y-8 flex-grow">
            {/* Admin Header Stats / Title */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono px-2 py-0.5 bg-brand-yellow/10 border border-brand-yellow/25 text-brand-yellow rounded-full">
                    SESSÃO ATIVA
                  </span>
                  <span className="text-[11px] text-gray-400 font-mono" id="active-session-username">{activeUserEmail}</span>
                </div>
                <h4 className="font-display font-black text-2xl text-white tracking-tight uppercase mt-1">
                  {language === "PT" ? "Controle de Vitrine" : "Showcase Dashboard"}
                </h4>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={handleResetDefaults}
                  className="px-4 py-2.5 bg-transparent text-[11px] font-bold tracking-widest uppercase border border-white/15 hover:border-brand-yellow hover:text-brand-yellow text-gray-400 rounded-lg transition-all cursor-pointer"
                >
                  {language === "PT" ? "Restaurar Padrões" : "Reset Originals"}
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2.5 bg-red-950/30 border border-red-500/10 text-red-400 font-bold hover:bg-red-950/80 hover:text-red-300 text-[11px] tracking-widest uppercase rounded-lg flex items-center gap-2 transition-all cursor-pointer"
                  title={language === "PT" ? "Voltar à tela de login admin" : "Log out to admin access screen"}
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-brand-yellow hover:bg-brand-yellow/90 text-brand-black font-extrabold text-[11px] tracking-widest uppercase rounded-lg flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(242,200,17,0.25)] hover:scale-[1.02] cursor-pointer"
                >
                  <Check className="w-4 h-4 stroke-[3px]" />
                  {language === "PT" ? "Salvar & Retornar" : "Save & Return"}
                </button>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex border-b border-white/10 pb-3 gap-6 overflow-x-auto scrollbar-none">
              <button
                onClick={() => setActiveTab("properties")}
                className={`pb-2 px-1 text-xs font-black tracking-widest uppercase transition-all border-b-2 cursor-pointer ${
                  activeTab === "properties"
                    ? "text-brand-yellow border-brand-yellow"
                    : "text-gray-400 border-transparent hover:text-white"
                }`}
              >
                {language === "PT" ? "Imóveis & Vitrine" : "Properties & Showcase"}
              </button>
              <button
                onClick={() => setActiveTab("background")}
                className={`pb-2 px-1 text-xs font-black tracking-widest uppercase transition-all border-b-2 cursor-pointer ${
                  activeTab === "background"
                    ? "text-brand-yellow border-brand-yellow"
                    : "text-gray-400 border-transparent hover:text-white"
                }`}
              >
                {language === "PT" ? "Imagens & Layout (Hero)" : "Hero Layout & Images"}
              </button>
              <button
                onClick={() => setActiveTab("contact")}
                className={`pb-2 px-1 text-xs font-black tracking-widest uppercase transition-all border-b-2 cursor-pointer ${
                  activeTab === "contact"
                    ? "text-brand-yellow border-brand-yellow"
                    : "text-gray-400 border-transparent hover:text-white"
                }`}
              >
                {language === "PT" ? "Contatos & Links" : "Contacts & Links"}
              </button>
              <button
                onClick={() => setActiveTab("users")}
                className={`pb-2 px-1 text-xs font-black tracking-widest uppercase transition-all border-b-2 cursor-pointer ${
                  activeTab === "users"
                    ? "text-brand-yellow border-brand-yellow"
                    : "text-gray-400 border-transparent hover:text-white"
                }`}
              >
                {language === "PT" ? "Usuários & Acesso" : "Users & Access"}
              </button>
            </div>

            {/* TAB 1: PROPERTIES MANAGEMENT */}
            {activeTab === "properties" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
                {/* Form to insert new properties (6 cols on lg) */}
                <div className="lg:col-span-6 space-y-5 bg-black/40 p-5 rounded-2xl border border-white/5">
                  <div className="flex items-center justify-between pb-2 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      {editingPropertyId ? (
                        <Pencil className="w-4 h-4 text-brand-yellow" />
                      ) : (
                        <BadgePlus className="w-4 h-4 text-brand-yellow" />
                      )}
                      <span className="font-display font-extrabold text-[#ede] text-sm tracking-wide uppercase">
                        {editingPropertyId 
                          ? (language === "PT" ? "Editar Imóvel" : "Edit Property")
                          : (language === "PT" ? "Cadastrar Novo Imóvel" : "Insert Property")
                        }
                      </span>
                    </div>
                    {editingPropertyId && (
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="px-2.5 py-1 text-[9px] font-bold tracking-wider uppercase bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded border border-white/15 transition-all cursor-pointer"
                      >
                        {language === "PT" ? "Cancelar" : "Cancel"}
                      </button>
                    )}
                  </div>

                  {addSuccess && (
                    <div className="p-3 text-xs bg-green-950/40 border border-green-500/20 text-green-400 rounded-lg flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      <span>{language === "PT" ? "Salvo com sucesso!" : "Saved successfully!"}</span>
                    </div>
                  )}

                  <form onSubmit={handleAddProperty} className="space-y-4">
                    {/* Title */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400 min-w-max">
                        {language === "PT" ? "Nome / Título *" : "Property Title *"}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Manchester High-Yield Suite"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-2 bg-brand-gray/40 rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors"
                      />
                    </div>

                    {/* Location & Strategy */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-gray-400">
                          {language === "PT" ? "Localização em UK *" : "UK Location *"}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Leeds, Yorks / Salford"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full px-3 py-2 bg-brand-gray/40 rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-gray-400">
                          Estratégia
                        </label>
                        <select
                          value={strategy}
                          onChange={(e) => setStrategy(e.target.value as "BTL" | "HMO" | "FLIP")}
                          className="w-full px-3 py-2 bg-[#1a1a1a] rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors"
                        >
                          <option value="BTL">Buy-to-Let (BTL)</option>
                          <option value="HMO">HMO (Multi-let)</option>
                          <option value="FLIP">Compra/Reforma (Flip)</option>
                        </select>
                      </div>
                    </div>

                    {/* Price & Expected Yield */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-gray-400">
                          {language === "PT" ? "Preço de Aporte" : "Investment Price"}
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. £145,000"
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                          className="w-full px-3 py-2 bg-brand-gray/40 rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-gray-400">
                          {language === "PT" ? "Retorno Projetado" : "Projected ROI/Yield"}
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 9.5% p.a."
                          value={expectedYield}
                          onChange={(e) => setExpectedYield(e.target.value)}
                          className="w-full px-3 py-2 bg-brand-gray/40 rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors"
                        />
                      </div>
                    </div>

                    {/* Photo selector/custom url */}
                    <div className="space-y-3">
                      <label className="text-[10px] uppercase font-bold text-gray-400 block">
                        {language === "PT" ? "Imagem da Propriedade *" : "Property Image *"}
                      </label>
                      
                      {/* Drag and Drop Zone + Click Uploader */}
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`relative border-2 border-dashed rounded-xl p-4 transition-all duration-200 text-center cursor-pointer flex flex-col items-center justify-center gap-2 ${
                          isDragging 
                            ? "border-brand-yellow bg-brand-yellow/10" 
                            : photoUrl && photoUrl.startsWith("data:")
                            ? "border-green-500/30 bg-green-500/5 hover:border-green-500/50"
                            : "border-white/10 bg-brand-gray/30 hover:border-white/20"
                        }`}
                        onClick={() => document.getElementById("computer-file-upload")?.click()}
                      >
                        <input
                          id="computer-file-upload"
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />

                        {photoUrl && photoUrl.startsWith("data:") ? (
                          <div className="flex flex-col items-center gap-1.5 w-full">
                            <div className="relative w-16 h-12 rounded border border-white/10 overflow-hidden">
                              <img src={photoUrl} className="w-full h-full object-cover" alt="Preview" />
                            </div>
                            <p className="text-[11px] text-green-400 font-medium truncate max-w-xs font-mono">
                              ✓ {localFileName || "uploaded_image.png"}
                            </p>
                            <p className="text-[9px] text-gray-500 font-mono">
                              {language === "PT" ? "Clique p/ alterar a foto" : "Click to change photo"}
                            </p>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-1.5 py-1">
                            <UploadCloud className={`w-6 h-6 ${isDragging ? "text-brand-yellow text-glow" : "text-gray-400"}`} />
                            <p className="text-xs text-[#ede] font-bold">
                              {language === "PT" ? "Carregar do Computador" : "Upload from Computer"}
                            </p>
                            <p className="text-[10px] text-gray-400 max-w-[240px] leading-snug">
                              {language === "PT" 
                                ? "Arraste e solte o arquivo ou clique para selecionar" 
                                : "Drag & drop image file or click to browse local storage"}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Presets and URL Fallback text */}
                      <div className="space-y-1.5">
                        <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">
                          {language === "PT" ? "Ou selecione fotos pré-definidas" : "Or choose a preset template"}
                        </span>
                        <div className="grid grid-cols-5 gap-1.5 border border-white/5 p-1.5 rounded-lg bg-black/60">
                          {PRESET_PHOTOS.map((pho, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setPhotoUrl(pho.url);
                                setLocalFileName("");
                              }}
                              className={`aspect-[4/3] rounded-md overflow-hidden relative border transition-all ${
                                photoUrl === pho.url ? "border-brand-yellow scale-[1.04] ring-2 ring-brand-yellow/30" : "border-white/10 hover:border-white/30"
                              }`}
                              title={pho.label}
                            >
                              <img src={pho.url} alt={pho.label} className="w-full h-full object-cover" />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Custom Image URL fallback input */}
                      <div className="space-y-1">
                        <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">
                          {language === "PT" ? "Ou insira o link web da imagem" : "Or input custom image web address"}
                        </span>
                        <input
                          type="url"
                          placeholder="https://images.unsplash.com/..."
                          value={photoUrl.startsWith("data:") ? "" : photoUrl}
                          onChange={(e) => {
                            setPhotoUrl(e.target.value);
                            setLocalFileName("");
                          }}
                          className="w-full px-3 py-2 bg-brand-gray/40 rounded-lg border border-white/10 text-white text-[10px] font-mono outline-none focus:border-brand-yellow transition-colors"
                        />
                      </div>
                    </div>

                    {/* External Property Link URL */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400 block">
                        {language === "PT" ? "Botão Quero Saber Mais *" : "Botão Quero Saber Mais *"}
                      </label>
                      <input
                        type="url"
                        required
                        value={propertyLink}
                        onChange={(e) => setPropertyLink(e.target.value)}
                        className="w-full px-3 py-2 bg-brand-gray/40 rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors"
                      />
                    </div>

                    {/* Description */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400">
                        {language === "PT" ? "Descrição Rápida (Opcional)" : "Short Description (Optional)"}
                      </label>
                      <textarea
                        rows={2}
                        placeholder="..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-3 py-2 bg-brand-gray/40 rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-brand-yellow hover:bg-brand-yellow/90 text-brand-black text-xs font-black tracking-widest rounded-lg uppercase flex items-center justify-center gap-2 transition-all shadow-md hover:scale-[1.01] cursor-pointer"
                    >
                      {editingPropertyId ? (
                        <>
                          <Pencil className="w-4 h-4" />
                          <span>{language === "PT" ? "SALVAR ALTERAÇÕES" : "SAVE CHANGES"}</span>
                        </>
                      ) : (
                        <>
                          <BadgePlus className="w-4 h-4" />
                          <span>{language === "PT" ? "ADICIONAR À VITRINE" : "INSERT TO SHOWCASE"}</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>

                {/* Current listings rendering (6 cols on lg) */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-brand-yellow" />
                      <span className="font-display font-extrabold text-[#ede] text-sm tracking-wide uppercase">
                        {language === "PT" ? "Ativos Cadastrados" : "Current Active Deals"}
                      </span>
                    </div>
                    <span className="text-xs font-mono font-bold text-brand-yellow">
                      {properties.length}
                    </span>
                  </div>

                  <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin">
                    {properties.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl bg-brand-gray/25 border border-white/5 flex items-start gap-4 hover:border-white/10 transition-all justify-between"
                      >
                        <div className="flex items-start gap-3 overflow-hidden">
                          <div className="w-16 h-12 rounded bg-gray-800 overflow-hidden shrink-0 mt-0.5">
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                          </div>
                          <div className="overflow-hidden">
                            <h5 className="text-white font-bold text-xs truncate max-w-xs">{item.title}</h5>
                            <div className="flex items-center gap-1.5 text-brand-yellow mt-0.5">
                              <MapPin className="w-3 h-3 text-brand-yellow" />
                              <span className="text-[9px] font-semibold uppercase truncate tracking-wider">
                                {item.location}
                              </span>
                            </div>
                            <div className="flex gap-2 items-center mt-1">
                              <span className="text-[8px] font-sans font-black bg-brand-yellow/10 text-brand-yellow border border-brand-yellow/20 px-1.5 py-0.2 rounded">
                                {item.strategy}
                              </span>
                              <span className="text-[10px] font-mono font-bold text-gray-400">
                                {item.price}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => handleEditPropertyClick(item)}
                            className={`p-2 rounded-lg transition-all cursor-pointer border ${
                              editingPropertyId === item.id
                                ? "text-brand-yellow bg-brand-yellow/15 border-brand-yellow/30"
                                : "text-gray-500 hover:text-brand-yellow hover:bg-white/5 border-transparent"
                            }`}
                            title={language === "PT" ? "Editar Propriedade" : "Edit Property"}
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProperty(item.id)}
                            className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all cursor-pointer border border-transparent"
                            title={language === "PT" ? "Excluir Propriedade" : "Delete Property"}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}

                    {properties.length === 0 && (
                      <div className="text-center py-12 text-gray-600 font-medium text-xs">
                        {language === "PT" ? "Nenhum ativo listado no momento." : "Zero properties currently listed."}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: HERO LAYOUT & IMAGES */}
            {activeTab === "background" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
                {/* Preference Selector & Guidelines (6 cols on lg) */}
                <div className="lg:col-span-6 space-y-6">
                  {/* CONFIGURAÇÃO DE EXIBIÇÃO (Web & Mobile layouts) */}
                  <div className="bg-black/40 p-5 rounded-2xl border border-white/5 space-y-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                      <Sparkles className="w-4 h-4 text-brand-yellow" />
                      <span className="font-display font-extrabold text-[#ede] text-sm tracking-wide uppercase">
                        {language === "PT" ? "Preferencia de Exibição" : "Layout Display Preferences"}
                      </span>
                    </div>

                    {saveLayoutSuccess && (
                      <div className="p-2 text-xs bg-green-950/40 border border-green-500/20 text-green-400 rounded-lg flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        <span>{language === "PT" ? "Preferências de layout salvas!" : "Layout preferences saved!"}</span>
                      </div>
                    )}

                    <form onSubmit={handleSaveLayoutSettings} className="space-y-4">
                      {/* Web Desktop Layout Selector */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-gray-400 block">
                          {language === "PT" ? "Fundo no Computador (Web Desktop)" : "Desktop Web Background"}
                        </label>
                        <select
                          value={webLayout}
                          onChange={(e) => setWebLayout(e.target.value)}
                          className="w-full px-3 py-2 bg-[#1a1a1a] rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors font-sans"
                        >
                          <option value="split">{language === "PT" ? "Tela Dividida (Esquerda + Direita)" : "Split Screen (Left + Right)"}</option>
                          <option value="right">{language === "PT" ? "Mostrar Apenas Foto da Direita" : "Show Right Image Only"}</option>
                          <option value="left">{language === "PT" ? "Mostrar Apenas Foto da Esquerda" : "Show Left Image Only"}</option>
                        </select>
                      </div>

                      {/* Mobile App Layout Selector */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-gray-400 block">
                          {language === "PT" ? "Fundo no Celular (Mobile App)" : "Mobile Background"}
                        </label>
                        <select
                          value={mobileLayout}
                          onChange={(e) => setMobileLayout(e.target.value)}
                          className="w-full px-3 py-2 bg-[#1a1a1a] rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors font-sans"
                        >
                          <option value="right">{language === "PT" ? "Mostrar Foto da Direita" : "Show Right Image"}</option>
                          <option value="left">{language === "PT" ? "Mostrar Foto da Esquerda" : "Show Left Image"}</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-brand-yellow hover:bg-brand-yellow/90 text-brand-black text-xs font-black tracking-widest rounded-lg uppercase flex items-center justify-center gap-2 transition-all shadow-md hover:scale-[1.01] cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>{language === "PT" ? "SALVAR PREFERÊNCIAS" : "SAVE PREFERENCES"}</span>
                      </button>
                    </form>
                  </div>

                  {/* Visual guidelines */}
                  <div className="bg-black/40 p-5 rounded-2xl border border-white/5 space-y-3">
                    <p className="font-display font-extrabold text-[#ede] text-sm tracking-wide uppercase border-b border-white/5 pb-2">
                      {language === "PT" ? "📌 Diretrizes para as Fotos" : "📌 Image Guidelines"}
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-xs text-gray-400 leading-relaxed">
                      <li><strong>{language === "PT" ? "Versão Web:" : "Web Version:"}</strong> {language === "PT" ? "A tela é dividida 50/50. A imagem da esquerda mostra os Prédios/UK e a da direita mostra a Adriana. Há um efeito de transição suave no centro." : "The screen is split 50/50. Left image shows Skyscrapers/UK, right shows Adriana. There is a smooth transition in the center."}</li>
                      <li><strong>{language === "PT" ? "Versão Mobile:" : "Mobile Version:"}</strong> {language === "PT" ? "Exibe a Imagem Selecionada em tela cheia com opacidade adaptada para leitura do texto." : "Displays the Selected Image in full screen with adapted opacity."}</li>
                      <li><strong>{language === "PT" ? "Proporções Recomendadas:" : "Recommended Ratios:"}</strong> {language === "PT" ? "A da Direita (Adriana) deve ser Retrato (4:5). A da Esquerda (Prédios) pode ser Paisagem ou Quadrada." : "Right image (Adriana) should be Portrait (4:5). Left image can be Landscape or Square."}</li>
                      <li><strong>{language === "PT" ? "Enquadramento da Adriana:" : "Adriana Framing:"}</strong> {language === "PT" ? "A pessoa deve estar no centro ou ligeiramente à esquerda na foto, facilitando a transição suave." : "The person should be centered or slightly to the left, facilitating the smooth transition."}</li>
                    </ul>
                  </div>
                </div>

                {/* Left & Right Image Uploads (6 cols on lg) */}
                <div className="lg:col-span-6 space-y-6">
                  {/* LEFT IMAGE UPLOAD (Lado Esquerdo - Prédios/UK) */}
                  <div className="bg-black/40 p-5 rounded-2xl border border-white/5 space-y-3">
                    <div className="flex items-center justify-between pb-1.5 border-b border-white/5">
                      <span className="text-xs font-display font-extrabold text-[#ede] tracking-wide uppercase">
                        {language === "PT" ? "1. Imagem da Esquerda (Web)" : "1. Left Image (Web)"}
                      </span>
                      {heroLeftImageFile && (
                        <button
                          type="button"
                          onClick={handleResetHeroLeftImage}
                          className="px-2 py-0.5 text-[8px] font-black tracking-widest uppercase bg-red-950/20 hover:bg-red-950/60 text-red-400 border border-red-500/20 rounded transition-all cursor-pointer"
                          title={language === "PT" ? "Restaurar os prédios originais" : "Reset to default skyscrapers"}
                        >
                          {language === "PT" ? "Restaurar Padrão" : "Reset Default"}
                        </button>
                      )}
                    </div>

                    {saveHeroLeftSuccess && (
                      <div className="p-2 text-xs bg-green-950/40 border border-green-500/20 text-green-400 rounded-lg flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        <span>{language === "PT" ? "Imagem da esquerda salva!" : "Left image saved!"}</span>
                      </div>
                    )}

                    <form onSubmit={handleSaveHeroLeftImage} className="space-y-3">
                      <div
                        onDragOver={handleHeroLeftDragOver}
                        onDragLeave={handleHeroLeftDragLeave}
                        onDrop={handleHeroLeftDrop}
                        className={`border border-dashed rounded-lg p-4 text-center transition-all ${
                          heroLeftDragging
                            ? "border-brand-yellow bg-brand-yellow/5"
                            : "border-white/10 hover:border-white/20 bg-brand-gray/10"
                        }`}
                      >
                        <input
                          type="file"
                          id="hero-left-file"
                          accept="image/*"
                          onChange={handleHeroLeftFileChange}
                          className="hidden"
                        />
                        <label
                          htmlFor="hero-left-file"
                          className="cursor-pointer flex flex-col items-center justify-center space-y-1.5"
                        >
                          <UploadCloud className="w-6 h-6 text-gray-500 hover:text-brand-yellow transition-colors" />
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">
                            {heroLeftLocalFileName || (language === "PT" ? "Arraste ou selecione a imagem da esquerda" : "Drag & drop or select left image")}
                          </span>
                        </label>
                      </div>

                      {heroLeftImageFile && (
                        <div className="aspect-[4/3] rounded-lg overflow-hidden bg-brand-gray border border-white/10 w-28 relative">
                          <img src={heroLeftImageFile} alt="Preview Left" className="w-full h-full object-cover" />
                        </div>
                      )}

                      <button
                        type="submit"
                        className="w-full py-2 bg-brand-yellow hover:bg-brand-yellow/90 text-brand-black text-[10px] font-black tracking-widest rounded-lg uppercase transition-all shadow-sm hover:scale-[1.01] cursor-pointer"
                      >
                        {language === "PT" ? "SALVAR IMAGEM DA ESQUERDA" : "SAVE LEFT IMAGE"}
                      </button>
                    </form>
                  </div>

                  {/* RIGHT IMAGE UPLOAD (Lado Direito - Adriana/Especialista) */}
                  <div className="bg-black/40 p-5 rounded-2xl border border-white/5 space-y-3">
                    <div className="flex items-center justify-between pb-1.5 border-b border-white/5">
                      <span className="text-xs font-display font-extrabold text-[#ede] tracking-wide uppercase">
                        {language === "PT" ? "2. Imagem da Direita (Web & Mobile)" : "2. Right Image (Web & Mobile)"}
                      </span>
                      {heroImageFile && (
                        <button
                          type="button"
                          onClick={handleResetHeroImage}
                          className="px-2 py-0.5 text-[8px] font-black tracking-widest uppercase bg-red-950/20 hover:bg-red-950/60 text-red-400 border border-red-500/20 rounded transition-all cursor-pointer"
                          title={language === "PT" ? "Restaurar a foto padrão da Adriana" : "Reset to default Adriana photo"}
                        >
                          {language === "PT" ? "Restaurar Padrão" : "Reset Default"}
                        </button>
                      )}
                    </div>

                    {saveHeroSuccess && (
                      <div className="p-2 text-xs bg-green-950/40 border border-green-500/20 text-green-400 rounded-lg flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        <span>{language === "PT" ? "Imagem da direita salva!" : "Right image saved!"}</span>
                      </div>
                    )}

                    <form onSubmit={handleSaveHeroImage} className="space-y-3">
                      <div
                        onDragOver={handleHeroDragOver}
                        onDragLeave={handleHeroDragLeave}
                        onDrop={handleHeroDrop}
                        className={`border border-dashed rounded-lg p-4 text-center transition-all ${
                          heroDragging
                            ? "border-brand-yellow bg-brand-yellow/5"
                            : "border-white/10 hover:border-white/20 bg-brand-gray/10"
                        }`}
                      >
                        <input
                          type="file"
                          id="hero-right-file"
                          accept="image/*"
                          onChange={handleHeroFileChange}
                          className="hidden"
                        />
                        <label
                          htmlFor="hero-right-file"
                          className="cursor-pointer flex flex-col items-center justify-center space-y-1.5"
                        >
                          <UploadCloud className="w-6 h-6 text-gray-500 hover:text-brand-yellow transition-colors" />
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">
                            {heroLocalFileName || (language === "PT" ? "Arraste ou selecione a imagem da direita" : "Drag & drop or select right image")}
                          </span>
                        </label>
                      </div>

                      {heroImageFile && (
                        <div className="aspect-[4/3] rounded-lg overflow-hidden bg-brand-gray border border-white/10 w-28 relative">
                          <img src={heroImageFile} alt="Preview Right" className="w-full h-full object-cover" />
                        </div>
                      )}

                      <button
                        type="submit"
                        className="w-full py-2 bg-brand-yellow hover:bg-brand-yellow/90 text-brand-black text-[10px] font-black tracking-widest rounded-lg uppercase transition-all shadow-sm hover:scale-[1.01] cursor-pointer"
                      >
                        {language === "PT" ? "SALVAR IMAGEM DA DIREITA" : "SAVE RIGHT IMAGE"}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: CONTACTS & LINKS */}
            {activeTab === "contact" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
                {/* Calendar Embed Configuration Card (6 cols on lg) */}
                <div className="lg:col-span-6 bg-black/40 p-5 rounded-2xl border border-white/5 space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                    <Calendar className="w-4 h-4 text-brand-yellow" />
                    <span className="font-display font-extrabold text-[#ede] text-sm tracking-wide uppercase">
                      {language === "PT" ? "Link da Agenda (Embed)" : "Calendar Embed Link"}
                    </span>
                  </div>

                  {saveCalendarSuccess && (
                    <div className="p-2.5 text-xs bg-green-950/40 border border-green-500/20 text-green-400 rounded-lg flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      <span>{language === "PT" ? "Link da agenda updated!" : "Calendar link updated!"}</span>
                    </div>
                  )}

                  <form onSubmit={handleSaveCalendarUrl} className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400 block">
                        {language === "PT" ? "URL do Iframe *" : "Iframe URL *"}
                      </label>
                      <input
                        type="url"
                        required
                        placeholder="https://plataforma.felipedamasceno.com.br/agendar/..."
                        value={calendarUrl}
                        onChange={(e) => setCalendarUrl(e.target.value)}
                        className="w-full px-3 py-2 bg-brand-gray/40 rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors font-mono"
                      />
                      <span className="text-[9px] text-gray-500 block leading-normal">
                        {language === "PT"
                          ? "Insira apenas o link (src) do iframe de agendamento."
                          : "Insert only the link (src) of the scheduling iframe."}
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-brand-yellow hover:bg-brand-yellow/90 text-brand-black text-xs font-black tracking-widest rounded-lg uppercase flex items-center justify-center gap-2 transition-all shadow-md hover:scale-[1.01] cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>{language === "PT" ? "SALVAR AGENDA" : "SAVE CALENDAR"}</span>
                    </button>
                  </form>
                </div>

                {/* WhatsApp Support Link Configuration Card (6 cols on lg) */}
                <div className="lg:col-span-6 bg-black/40 p-5 rounded-2xl border border-white/5 space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                    <MessageSquare className="w-4 h-4 text-brand-yellow" />
                    <span className="font-display font-extrabold text-[#ede] text-sm tracking-wide uppercase">
                      {language === "PT" ? "Botão Fale Conosco (WhatsApp)" : "Talk to Support Button (WhatsApp)"}
                    </span>
                  </div>

                  {saveWhatsappSuccess && (
                    <div className="p-2.5 text-xs bg-green-950/40 border border-green-500/20 text-green-400 rounded-lg flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      <span>{language === "PT" ? "Link do WhatsApp do suporte atualizado!" : "Support WhatsApp link updated!"}</span>
                    </div>
                  )}

                  <form onSubmit={handleSaveWhatsappUrl} className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400 block">
                        {language === "PT" ? "Link do WhatsApp do Suporte *" : "Support WhatsApp Link *"}
                      </label>
                      <input
                        type="url"
                        required
                        placeholder="https://wa.me/..."
                        value={whatsappUrl}
                        onChange={(e) => setWhatsappUrl(e.target.value)}
                        className="w-full px-3 py-2 bg-brand-gray/40 rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors font-mono"
                      />
                      <span className="text-[9px] text-gray-500 block leading-normal">
                        {language === "PT"
                          ? "Insira o link do WhatsApp para onde o botão 'Fale com nossa equipe' deve redirecionar."
                          : "Insert the WhatsApp link that the 'Talk to our team' button should redirect to."}
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-brand-yellow hover:bg-brand-yellow/90 text-brand-black text-xs font-black tracking-widest rounded-lg uppercase flex items-center justify-center gap-2 transition-all shadow-md hover:scale-[1.01] cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>{language === "PT" ? "SALVAR LINK DO WHATSAPP" : "SAVE WHATSAPP LINK"}</span>
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* TAB 4: USERS & ACCESS */}
            {activeTab === "users" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
                {/* Form to insert new users (5 cols on lg) */}
                <div className="lg:col-span-5 space-y-5 bg-black/40 p-5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                    <UserPlus className="w-4 h-4 text-brand-yellow" />
                    <span className="font-display font-extrabold text-[#ede] text-sm tracking-wide uppercase">
                      {language === "PT" ? "Cadastrar Novo Usuário" : "Register New User"}
                    </span>
                  </div>

                  {userError && (
                    <div className="p-2.5 text-xs bg-red-950/40 border border-red-500/20 text-red-400 rounded-lg text-center font-semibold animate-fade-in">
                      {userError}
                    </div>
                  )}

                  {userSuccess && (
                    <div className="p-2.5 text-xs bg-green-950/40 border border-green-500/20 text-green-400 rounded-lg flex items-center gap-2 animate-fade-in">
                      <Check className="w-4 h-4" />
                      <span>{language === "PT" ? "Usuário cadastrado com sucesso!" : "User registered successfully!"}</span>
                    </div>
                  )}

                  <form onSubmit={handleAddUser} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400 block">
                        {language === "PT" ? "Nome de Usuário / E-mail *" : "Username / Email *"}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={newUserType === "google" ? "exemplo@gmail.com" : "admin.financeiro"}
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        className="w-full px-3 py-2 bg-brand-gray/40 rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400 block">
                        {language === "PT" ? "Tipo de Autenticação" : "Authentication Type"}
                      </label>
                      <select
                        value={newUserType}
                        onChange={(e) => setNewUserType(e.target.value as "local" | "google")}
                        className="w-full px-3 py-2 bg-brand-gray/40 rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors cursor-pointer"
                      >
                        <option value="local">{language === "PT" ? "Senha Manual" : "Manual Password"}</option>
                        <option value="google">{language === "PT" ? "Autenticação Google" : "Google Sign-In"}</option>
                      </select>
                    </div>

                    {newUserType === "local" && (
                      <div className="space-y-1 animate-fade-in">
                        <label className="text-[10px] uppercase font-bold text-gray-400 block">
                          {language === "PT" ? "Senha de Acesso *" : "Access Password *"}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="@MinhaSenhaSegura123"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="w-full px-3 py-2 bg-brand-gray/40 rounded-lg border border-white/10 text-white text-xs outline-none focus:border-brand-yellow transition-colors font-mono"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-brand-yellow hover:bg-brand-yellow/90 text-brand-black text-xs font-black tracking-widest rounded-lg uppercase flex items-center justify-center gap-2 transition-all shadow-md hover:scale-[1.01] cursor-pointer mt-6"
                    >
                      <UserPlus className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>{language === "PT" ? "CADASTRAR USUÁRIO" : "REGISTER USER"}</span>
                    </button>
                  </form>
                </div>

                {/* List of active users (7 cols on lg) */}
                <div className="lg:col-span-7 bg-black/40 p-5 rounded-2xl border border-white/5 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-brand-yellow" />
                      <span className="font-display font-extrabold text-[#ede] text-sm tracking-wide uppercase">
                        {language === "PT" ? "Usuários Cadastrados" : "Registered Users"}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 bg-brand-yellow/10 border border-brand-yellow/25 text-brand-yellow rounded-full">
                      {adminUsers.length}
                    </span>
                  </div>

                  <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                    {adminUsers.map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-3.5 bg-brand-gray/10 hover:bg-brand-gray/20 rounded-xl border border-white/5 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-brand-gray/40 border border-white/10 flex items-center justify-center text-brand-yellow">
                            {user.type === "google" ? (
                              <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12.24 10.285V13.4h6.887C18.2 15.614 15.645 18 12.24 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.705 0 3.27.614 4.49 1.643l2.457-2.457C17.343 1.614 14.957 1 12.24 1 6.705 1 2.24 5.465 2.24 11s4.465 10 10 10c5.78 0 9.63-4.06 9.63-9.785 0-.66-.079-1.3-.22-1.93H12.24z"/>
                              </svg>
                            ) : (
                              <Lock className="w-4 h-4" />
                            )}
                          </div>
                          <div>
                            <p className="text-xs font-mono text-white break-all pr-2">{user.username}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[9px] text-gray-500 uppercase tracking-wider">
                                {user.type === "google" ? "Google Account" : "Local Password"}
                              </span>
                              <span className="text-[9px] text-gray-600 font-mono">•</span>
                              <span className="text-[9px] text-gray-500 font-mono">{user.createdAt}</span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="p-2 hover:bg-red-950/40 hover:text-red-400 text-gray-500 rounded-lg transition-all opacity-100 lg:opacity-0 group-hover:opacity-100 cursor-pointer"
                          title={language === "PT" ? "Remover Usuário" : "Remove User"}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mock Google Login Modal */}
      {showGoogleMock && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl z-10 text-gray-900 flex flex-col font-sans border border-gray-200 animate-fade-in">
            {/* Google Logo */}
            <div className="flex justify-center mb-4">
              <svg className="w-10 h-10" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.64 14.99 1 12 1 7.35 1 3.37 3.65 1.39 7.5l3.92 3.04c.95-2.85 3.62-5.5 6.69-5.5z"
                />
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.76 2.91c2.2-2.03 3.67-5.02 3.67-8.64z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.31 10.54c-.24-.72-.37-1.5-.37-2.29s.13-1.57.37-2.29L1.39 2.92C.5 4.7.01 6.78.01 9s.49 4.3 1.38 6.08l3.92-3.54z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c3.24 0 5.97-1.08 7.96-2.91l-3.76-2.91c-1.1.74-2.5 1.18-4.2 1.18-3.07 0-5.74-2.65-6.69-5.5L1.39 16.4c1.98 3.85 5.96 6.6 10.61 6.6z"
                />
              </svg>
            </div>

            {/* Google Sign In Header */}
            <div className="text-center space-y-1 mb-6">
              <h4 className="text-xl font-normal text-gray-800">
                Fazer login com o Google
              </h4>
              <p className="text-xs text-gray-500">
                para Prospera Capital
              </p>
            </div>

            {googleError && (
              <div className="p-3 mb-4 text-xs bg-red-50 border border-red-200 text-red-600 rounded-lg text-center font-medium">
                {googleError}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setGoogleError("");
                const emailClean = mockGoogleEmail.trim().toLowerCase();
                const foundUser = adminUsers.find(u => u.username.toLowerCase() === emailClean && u.type === "google");
                if (foundUser) {
                  setIsLoggedIn(true);
                  setActiveUserEmail(foundUser.username);
                  try {
                    sessionStorage.setItem("prospera_admin_logged", "true");
                    sessionStorage.setItem("prospera_admin_email", foundUser.username);
                  } catch (_) {}
                  setShowGoogleMock(false);
                } else {
                  setGoogleError(
                    language === "PT"
                      ? "Este e-mail do Google não tem acesso ao painel administrador."
                      : "This Google email does not have permission to access the admin panel."
                  );
                }
              }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <input
                  type="email"
                  required
                  placeholder="E-mail ou telefone"
                  value={mockGoogleEmail}
                  onChange={(e) => setMockGoogleEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-800 text-sm focus:border-blue-500 outline-none transition-colors"
                />
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowGoogleMock(false)}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  Próximo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
