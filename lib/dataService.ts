import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "./db";
import { User } from "@/models/User";
import { Project } from "@/models/Project";
import { Article } from "@/models/Article";
import { Experience } from "@/models/Experience";
import { Skill } from "@/models/Skill";
import { Settings } from "@/models/Settings";

const FALLBACK_FILE_PATH = path.join(process.cwd(), "db_fallback.json");

// Helper to check if MongoDB is configured
function isMongoConfigured(): boolean {
  return !!process.env.MONGODB_URI;
}

// Clean and format slug queries to resolve space-separated or encoded strings
function cleanSlugify(slug: string): string {
  if (!slug) return "";
  try {
    const decoded = decodeURIComponent(slug);
    return decoded
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");
  } catch (e) {
    return slug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");
  }
}

// Generate default mock data to seed the application
async function generateSeedData() {
  const hashedPassword = await bcrypt.hash("admin123", 10);
  
  return {
    users: [
      {
        id: "usr_1",
        email: "admin@architect.com",
        password: hashedPassword,
        role: "admin",
        createdAt: new Date().toISOString(),
      }
    ],
    projects: [
      {
        id: "proj_1",
        title: "The Monolith House",
        slug: "the-monolith-house",
        coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
        images: [
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
          "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80",
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80"
        ],
        description: "A minimalist raw concrete residence designed to blend into the surrounding hills, featuring an inner courtyard that channels light and wind.",
        details: {
          location: "Kyoto, Japan",
          year: "2024",
          client: "Sato Family",
          siteArea: "600 sqm",
          builtArea: "350 sqm",
          status: "Completed",
          buildingType: "Residential",
          area: "350 sqm"
        },
        concept: "The project explore the dialogue between raw textured concrete walls and the shifting natural light of Kyoto's hills. By breaking the volume into two offset blocks, we created a sheltered inner garden that serves as the spiritual heart of the home, allowing air and diffuse light to permeate all living spaces.",
        process: "The structural concrete was cast on site using rough cedar boards as formwork, leaving a rich timber grain texture on the walls. This creates a tactile surface that softens the monolithic presence of the material.",
        materials: ["Raw Board-Formed Concrete", "Natural Hinoki Wood", "Honed Black Slate", "Bronze Detailing"],
        journey: "Construction spanned 18 months, with meticulous coordination required to pour the architectural concrete walls without visible joints. Local Kyoto carpenters crafted the sliding screen systems and Hinoki ceiling planks.",
        drawings: [
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
        ],
        pdfUrl: "",
        featured: true,
        published: true,
        order: 1,
        seo: {
          title: "The Monolith House | Kyoto Minimalist Architecture",
          description: "A minimalist concrete residence designed to blend into the hills of Kyoto, featuring on-site board-formed concrete and traditional wood screens.",
          keywords: ["minimalist house", "kyoto architecture", "concrete residence", "japanese design"]
        }
      },
      {
        id: "proj_2",
        title: "Slab & Timber Pavilions",
        slug: "slab-and-timber-pavilions",
        coverImage: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80",
        images: [
          "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80",
          "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
          "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80"
        ],
        description: "A boutique wellness retreat constructed from locally harvested timber and structural steel slabs, centering around volcanic hot springs.",
        details: {
          location: "Oregon, USA",
          year: "2025",
          client: "Aura Retreats",
          siteArea: "12,000 sqm",
          builtArea: "1,800 sqm",
          status: "Ongoing",
          buildingType: "Hospitality",
          area: "1,800 sqm"
        },
        concept: "Designed to float above the forest floor, these pavilions use a grid of heavy Douglas fir timber columns anchored by thin steel plates. Large structural glass envelopes dissolve the boundary between the interior warm spaces and the ancient redwood forest outside.",
        process: "Pre-fabricated timber frames were assembled on site using hidden steel fasteners, reducing local ecosystem disturbance. Glulam columns sit on steel pilotis to allow forest floor growth to continue uninterrupted.",
        materials: ["Douglas Fir Glulam", "Structural Steel Slabs", "Low-Iron Structural Glass", "Basalt Stone Flooring"],
        journey: "Currently in phase two of construction. Foundation pilings and the primary timber structures have been completed. Mechanical and heating integration using volcanic geothermal thermal heat is underway.",
        drawings: [
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
        ],
        pdfUrl: "",
        featured: true,
        published: true,
        order: 2,
        seo: {
          title: "Slab & Timber Pavilions | Oregon Forest Retreat",
          description: "A premium eco-resort centering on heavy timber structures, structural glass facades, and geothermal hot springs integration.",
          keywords: ["timber pavilion", "eco resort", "oregon architecture", "forest wellness"]
        }
      },
      {
        id: "proj_3",
        title: "Oculus Ecology Tower",
        slug: "oculus-ecology-tower",
        coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
        images: [
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
          "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=80"
        ],
        description: "An ecological urban mixed-use tower with a central green atrium that acts as a natural air filter and daylight column.",
        details: {
          location: "Berlin, Germany",
          year: "2026",
          client: "Berlin Green Dev Co",
          siteArea: "3,500 sqm",
          builtArea: "8,500 sqm",
          status: "Concept",
          buildingType: "Urban Design",
          area: "8,500 sqm"
        },
        concept: "Oculus Tower challenges the typical glass skyscraper by introducing a helical vertical green space through its center. The oculus shaped top acts as a massive wind and sun scoop, driving fresh air down through the atrium and capturing solar energy.",
        process: "Engineered using mass timber panels (CLT) for the floor plates and a peripheral double-skin facade that regulates temperature passively through sensor-driven louvers.",
        materials: ["Cross-Laminated Timber (CLT)", "Recycled Aluminum Mullions", "Triple-Pane Passive Glass", "Local Terracotta Panel Cladding"],
        journey: "The project won first prize in the Berlin Sustainable Tower competition and is currently undergoing structural feasibility studies and local zoning permissions.",
        drawings: [
          "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
        ],
        pdfUrl: "",
        featured: false,
        published: true,
        order: 3,
        seo: {
          title: "Oculus Ecology Tower | Sustainable Timber Skyscraper Concept",
          description: "A visionary vertical community in Berlin, integrating mass timber structure and passive thermodynamic atrium design.",
          keywords: ["mass timber skyscraper", "berlin architecture concept", "green tower", "passive design"]
        }
      }
    ],
    articles: [
      {
        id: "art_1",
        title: "The Poetry of Raw Concrete",
        slug: "the-poetry-of-raw-concrete",
        coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
        content: "<p>Architectural concrete is often misunderstood as cold and unyielding. However, when treated with the care of an artisan, it becomes a canvas for light and texture. By using rough, aged cedar boards to form our walls, we transfer the history of the timber onto the stone. The concrete captures the knots, grain, and seams of the wood, creating a warm, organic concrete envelope that changes tone with the humidity and angle of the sun.</p><p>In <em>The Monolith House</em>, we observed how the concrete walls absorb the golden sunset, diffusing a soft ambient warmth that feels closer to ancient stone blocks than industrial panels. This materiality teaches us that the key to modern architecture is not the abandonment of history, but the permanent capturing of it in our structures.</p>",
        tags: ["Materials", "Brutalism", "Tactility"],
        readTime: "4 mins",
        published: true,
        publishedAt: new Date().toISOString(),
      },
      {
        id: "art_2",
        title: "Designing with Void: The Silent Spaces",
        slug: "designing-with-void",
        coverImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
        content: "<p>We often define architecture by its solids—the walls, columns, and slabs that delineate space. Yet the true medium of architecture is the void, the negative space where human life actually unfolds. When we design a house, we are not building walls; we are carving voids.</p><p>By intentionally introducing courtyard voids, light wells, and double-height volumes, we create spaces of silence and pause. These moments of empty space allow the mind to settle and notice the subtle shifts of daylight, the rustle of wind, or the sound of water. In our busy cities, the luxury of space is not in square footage, but in the emptiness we choose to leave untouched.</p>",
        tags: ["Philosophy", "Space", "Minimalism"],
        readTime: "6 mins",
        published: true,
        publishedAt: new Date().toISOString(),
      }
    ],
    experience: [
      {
        id: "exp_1",
        company: "Sarmishtha Singh Chauhan",
        role: "Principal Architect & Founder",
        duration: "2022 - Present",
        description: "Leading an award-winning design studio focusing on high-end residential, cultural, and ecological commercial structures. Overseeing all design phases from concept sketches to execution detailing.",
        awards: ["Architectural Digest AD100", "Gold Medal for Sustainable Residential Design 2025"],
        order: 1
      },
      {
        id: "exp_2",
        company: "Kengo Kuma & Associates",
        role: "Senior Associate & Project Lead",
        duration: "2018 - 2022",
        description: "Managed design teams for major institutional and hotel projects in Tokyo and Europe. Focused on wood joining systems and natural material integration.",
        awards: ["Tokyo Timber Association Award 2020"],
        order: 2
      },
      {
        id: "exp_3",
        company: "Olson Kundig Architects",
        role: "Project Architect",
        duration: "2014 - 2018",
        description: "Worked on high-end custom residences in the Pacific Northwest. Developed dynamic kinetic facades and integrated steel craft details.",
        awards: ["AIA Northwest Honor Award 2017"],
        order: 3
      }
    ],
    skills: [
      {
        id: "sk_1",
        category: "Core Practice",
        items: ["Architectural Design", "Interior Architecture", "Urban Masterplanning", "Construction Documentation", "Sustainable Passive Design", "Site Analysis"],
        order: 1
      },
      {
        id: "sk_2",
        category: "BIM & Visualization",
        items: ["Autodesk Revit", "McNeel Rhino 3D", "Grasshopper (Parametric)", "AutoCAD", "V-Ray Renderer", "Enscape", "Lumion"],
        order: 2
      },
      {
        id: "sk_3",
        category: "Creative Tools",
        items: ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Physical Model Crafting", "Geotechnical Site Mapping"],
        order: 3
      }
    ],
    settings: {
      id: "set_1",
      key: "site_settings",
      heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      heroTitle: "Form. Light. Space.",
      heroSubtitle: "We design timeless architectural structures that blend context, materiality, and human experience.",
      introText: "An award-winning architecture and design practice creating residences, commercial environments, and public spaces of enduring clarity.",
      aboutText: "Founded on the belief that architecture shapes our everyday lives, our practice focuses on clean lines, local materials, and sustainable concepts. We believe in building projects that belong to their context and age gracefully over time. We collaborate closely with clients and master builders to deliver bespoke spaces characterized by rigorous geometry and tactile warmth.",
      aboutImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
      philosophyTitle: "An Architecture of Enduring Resonance",
      philosophyText: "Our philosophy centers on three core principles: context, materiality, and human experience. We do not impose forms; we listen to the landscape, the historical footprint, and the tectonic opportunities of the site. True sustainability is building structures that are loved and constructed to endure for generations.",
      philosophyImage: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80",
      philosophySections: [
        {
          id: "phil_1",
          title: "Respect for Context",
          text: "Every building belongs to a specific geography, culture, and climate. Our designs emerge from deep site analysis, mapping the angles of the sun, local wind directions, and surrounding building heights to create structures that feel organically integrated.",
          image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"
        },
        {
          id: "phil_2",
          title: "Tectonic Materiality",
          text: "We believe in honest materials—concrete that looks like concrete, timber that smells of the forest, and steel that expresses structural strength. By detailing materials carefully, we invite touch and allow the building to age with beauty.",
          image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80"
        }
      ],
      contactEmail: "info@sarmishthasingh.com",
      contactPhone: "+1 (503) 555-0198",
      contactAddress: "420 NW 11th Avenue, Portland, OR 97209, USA",
      contactMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2795.3486793132717!2d-122.6847846!3d45.5234502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54950a042125efdf%3A0x7d6a5c1dfa149f8!2sPortland%20Pearl%20District!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus",
      socials: {
        instagram: "https://instagram.com/sarmishtha_singh",
        linkedin: "https://linkedin.com/in/sarmishtha-singh",
        behance: "https://behance.net/sarmishtha_singh",
        website: "https://sarmishthasingh.com"
      },
      resumePdfUrl: "",
      portfolioPdfUrl: ""
    }
  };
}

// Read database state from JSON fallback file
async function readFallbackDb() {
  if (!fs.existsSync(FALLBACK_FILE_PATH)) {
    const seed = await generateSeedData();
    fs.writeFileSync(FALLBACK_FILE_PATH, JSON.stringify(seed, null, 2), "utf8");
    return seed;
  }
  try {
    const raw = fs.readFileSync(FALLBACK_FILE_PATH, "utf8");
    return JSON.parse(raw);
  } catch (e) {
    const seed = await generateSeedData();
    fs.writeFileSync(FALLBACK_FILE_PATH, JSON.stringify(seed, null, 2), "utf8");
    return seed;
  }
}

// Write database state to JSON fallback file
function writeFallbackDb(data: any) {
  fs.writeFileSync(FALLBACK_FILE_PATH, JSON.stringify(data, null, 2), "utf8");
}

let seedingPromise: Promise<void> | null = null;
let isSeeded = false;

async function initializeAndSeedDatabase() {
  if (isSeeded) return;
  if (seedingPromise) {
    await seedingPromise;
    return;
  }

  seedingPromise = (async () => {
    try {
      await connectToDatabase();
      
      // Check Settings
      let settings = await Settings.findOne({ key: "site_settings" });
      const userCount = await User.countDocuments({});
      const projectCount = await Project.countDocuments({});
      const experienceCount = await Experience.countDocuments({});
      const skillCount = await Skill.countDocuments({});
      
      if (!settings || userCount === 0 || projectCount === 0 || experienceCount === 0 || skillCount === 0) {
        const seed = await generateSeedData();
        
        if (!settings) {
          settings = new Settings(seed.settings);
          await settings.save();
        }
        
        if (userCount === 0) {
          for (const u of seed.users) {
            const newUser = new User(u);
            await newUser.save();
          }
        }
        
        if (projectCount === 0) {
          for (const p of seed.projects) {
            const { id, ...pData } = p;
            const newProject = new Project(pData);
            await newProject.save();
          }
        }
        
        if (experienceCount === 0) {
          for (const e of seed.experience) {
            const { id, ...eData } = e;
            const newExp = new Experience(eData);
            await newExp.save();
          }
        }
        
        if (skillCount === 0) {
          for (const s of seed.skills) {
            const { id, ...sData } = s;
            const newSkill = new Skill(sData);
            await newSkill.save();
          }
        }
      }
      isSeeded = true;
    } catch (error) {
      console.error("Failed to seed live database:", error);
      seedingPromise = null;
      throw error;
    }
  })();

  await seedingPromise;
}

export const dataService = {
  // === USER OPERATIONS ===
  async getUsers() {
    if (isMongoConfigured()) {
      await initializeAndSeedDatabase();
      return User.find({});
    } else {
      const db = await readFallbackDb();
      return db.users;
    }
  },

  async getUserByEmail(email: string) {
    if (isMongoConfigured()) {
      await initializeAndSeedDatabase();
      return User.findOne({ email });
    } else {
      const db = await readFallbackDb();
      return db.users.find((u: any) => u.email === email) || null;
    }
  },

  async createUser(userData: any) {
    if (isMongoConfigured()) {
      await connectToDatabase();
      const user = new User(userData);
      return user.save();
    } else {
      const db = await readFallbackDb();
      const newUser = {
        id: "usr_" + Date.now(),
        ...userData,
        createdAt: new Date().toISOString(),
      };
      db.users.push(newUser);
      writeFallbackDb(db);
      return newUser;
    }
  },

  // === PROJECT OPERATIONS ===
  async getProjects() {
    if (isMongoConfigured()) {
      await initializeAndSeedDatabase();
      return Project.find({}).sort({ order: 1 });
    } else {
      const db = await readFallbackDb();
      return db.projects.sort((a: any, b: any) => (a.order || 0) - (b.order || 0));
    }
  },

  async getProjectBySlug(slug: string) {
    const cleanQuerySlug = cleanSlugify(slug);

    if (isMongoConfigured()) {
      await initializeAndSeedDatabase();
      const regexPattern = new RegExp("^" + cleanQuerySlug.replace(/-/g, "[\\s-]") + "$", "i");
      return Project.findOne({ 
        $or: [
          { slug: cleanQuerySlug },
          { slug: regexPattern }
        ]
      });
    } else {
      const db = await readFallbackDb();
      return db.projects.find((p: any) => cleanSlugify(p.slug) === cleanQuerySlug) || null;
    }
  },

  async getProjectById(id: string) {
    if (isMongoConfigured()) {
      await initializeAndSeedDatabase();
      return Project.findById(id);
    } else {
      const db = await readFallbackDb();
      return db.projects.find((p: any) => p.id === id || p._id === id) || null;
    }
  },

  async saveProject(projectData: any) {
    if (isMongoConfigured()) {
      await connectToDatabase();
      if (projectData._id || projectData.id) {
        const id = projectData._id || projectData.id;
        return Project.findByIdAndUpdate(id, projectData, { new: true });
      } else {
        const project = new Project(projectData);
        return project.save();
      }
    } else {
      const db = await readFallbackDb();
      const id = projectData.id || projectData._id;
      if (id) {
        const idx = db.projects.findIndex((p: any) => p.id === id || p._id === id);
        if (idx !== -1) {
          db.projects[idx] = { ...db.projects[idx], ...projectData, updatedAt: new Date().toISOString() };
          writeFallbackDb(db);
          return db.projects[idx];
        }
      }
      
      const newProj = {
        id: "proj_" + Date.now(),
        ...projectData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      db.projects.push(newProj);
      writeFallbackDb(db);
      return newProj;
    }
  },

  async deleteProject(id: string) {
    if (isMongoConfigured()) {
      await connectToDatabase();
      return Project.findByIdAndDelete(id);
    } else {
      const db = await readFallbackDb();
      db.projects = db.projects.filter((p: any) => p.id !== id && p._id !== id);
      writeFallbackDb(db);
      return true;
    }
  },

  async updateProjectsOrder(orderList: { id: string; order: number }[]) {
    if (isMongoConfigured()) {
      await connectToDatabase();
      for (const item of orderList) {
        await Project.findByIdAndUpdate(item.id, { order: item.order });
      }
      return true;
    } else {
      const db = await readFallbackDb();
      for (const item of orderList) {
        const proj = db.projects.find((p: any) => p.id === item.id || p._id === item.id);
        if (proj) {
          proj.order = item.order;
        }
      }
      writeFallbackDb(db);
      return true;
    }
  },

  // === ARTICLE OPERATIONS ===
  async getArticles() {
    if (isMongoConfigured()) {
      await initializeAndSeedDatabase();
      return Article.find({}).sort({ publishedAt: -1 });
    } else {
      const db = await readFallbackDb();
      return db.articles.sort((a: any, b: any) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    }
  },

  async getArticleBySlug(slug: string) {
    const cleanQuerySlug = cleanSlugify(slug);

    if (isMongoConfigured()) {
      await initializeAndSeedDatabase();
      const regexPattern = new RegExp("^" + cleanQuerySlug.replace(/-/g, "[\\s-]") + "$", "i");
      return Article.findOne({
        $or: [
          { slug: cleanQuerySlug },
          { slug: regexPattern }
        ]
      });
    } else {
      const db = await readFallbackDb();
      return db.articles.find((a: any) => cleanSlugify(a.slug) === cleanQuerySlug) || null;
    }
  },

  async getArticleById(id: string) {
    if (isMongoConfigured()) {
      await initializeAndSeedDatabase();
      return Article.findById(id);
    } else {
      const db = await readFallbackDb();
      return db.articles.find((a: any) => a.id === id || a._id === id) || null;
    }
  },

  async saveArticle(articleData: any) {
    if (isMongoConfigured()) {
      await connectToDatabase();
      if (articleData._id || articleData.id) {
        const id = articleData._id || articleData.id;
        return Article.findByIdAndUpdate(id, articleData, { new: true });
      } else {
        const article = new Article(articleData);
        return article.save();
      }
    } else {
      const db = await readFallbackDb();
      const id = articleData.id || articleData._id;
      if (id) {
        const idx = db.articles.findIndex((a: any) => a.id === id || a._id === id);
        if (idx !== -1) {
          db.articles[idx] = { ...db.articles[idx], ...articleData, updatedAt: new Date().toISOString() };
          writeFallbackDb(db);
          return db.articles[idx];
        }
      }
      
      const newArt = {
        id: "art_" + Date.now(),
        ...articleData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      db.articles.push(newArt);
      writeFallbackDb(db);
      return newArt;
    }
  },

  async deleteArticle(id: string) {
    if (isMongoConfigured()) {
      await connectToDatabase();
      return Article.findByIdAndDelete(id);
    } else {
      const db = await readFallbackDb();
      db.articles = db.articles.filter((a: any) => a.id !== id && a._id !== id);
      writeFallbackDb(db);
      return true;
    }
  },

  // === EXPERIENCE OPERATIONS ===
  async getExperiences() {
    if (isMongoConfigured()) {
      await initializeAndSeedDatabase();
      return Experience.find({}).sort({ order: 1 });
    } else {
      const db = await readFallbackDb();
      return db.experience.sort((a: any, b: any) => (a.order || 0) - (b.order || 0));
    }
  },

  async saveExperience(expData: any) {
    if (isMongoConfigured()) {
      await connectToDatabase();
      if (expData._id || expData.id) {
        const id = expData._id || expData.id;
        return Experience.findByIdAndUpdate(id, expData, { new: true });
      } else {
        const exp = new Experience(expData);
        return exp.save();
      }
    } else {
      const db = await readFallbackDb();
      const id = expData.id || expData._id;
      if (id) {
        const idx = db.experience.findIndex((e: any) => e.id === id || e._id === id);
        if (idx !== -1) {
          db.experience[idx] = { ...db.experience[idx], ...expData, updatedAt: new Date().toISOString() };
          writeFallbackDb(db);
          return db.experience[idx];
        }
      }
      
      const newExp = {
        id: "exp_" + Date.now(),
        ...expData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      db.experience.push(newExp);
      writeFallbackDb(db);
      return newExp;
    }
  },

  async deleteExperience(id: string) {
    if (isMongoConfigured()) {
      await connectToDatabase();
      return Experience.findByIdAndDelete(id);
    } else {
      const db = await readFallbackDb();
      db.experience = db.experience.filter((e: any) => e.id !== id && e._id !== id);
      writeFallbackDb(db);
      return true;
    }
  },

  // === SKILL OPERATIONS ===
  async getSkills() {
    if (isMongoConfigured()) {
      await initializeAndSeedDatabase();
      return Skill.find({}).sort({ order: 1 });
    } else {
      const db = await readFallbackDb();
      return db.skills.sort((a: any, b: any) => (a.order || 0) - (b.order || 0));
    }
  },

  async saveSkill(skillData: any) {
    if (isMongoConfigured()) {
      await connectToDatabase();
      if (skillData._id || skillData.id) {
        const id = skillData._id || skillData.id;
        return Skill.findByIdAndUpdate(id, skillData, { new: true });
      } else {
        const skill = new Skill(skillData);
        return skill.save();
      }
    } else {
      const db = await readFallbackDb();
      const id = skillData.id || skillData._id;
      if (id) {
        const idx = db.skills.findIndex((s: any) => s.id === id || s._id === id);
        if (idx !== -1) {
          db.skills[idx] = { ...db.skills[idx], ...skillData, updatedAt: new Date().toISOString() };
          writeFallbackDb(db);
          return db.skills[idx];
        }
      }
      
      const newSkill = {
        id: "sk_" + Date.now(),
        ...skillData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      db.skills.push(newSkill);
      writeFallbackDb(db);
      return newSkill;
    }
  },

  async deleteSkill(id: string) {
    if (isMongoConfigured()) {
      await connectToDatabase();
      return Skill.findByIdAndDelete(id);
    } else {
      const db = await readFallbackDb();
      db.skills = db.skills.filter((s: any) => s.id !== id && s._id !== id);
      writeFallbackDb(db);
      return true;
    }
  },

  // === SETTINGS OPERATIONS ===
  async getSettings() {
    if (isMongoConfigured()) {
      await initializeAndSeedDatabase();
      let settings = await Settings.findOne({ key: "site_settings" });
      if (!settings) {
        const seed = await generateSeedData();
        settings = new Settings(seed.settings);
        await settings.save();
      }
      return settings;
    } else {
      const db = await readFallbackDb();
      return db.settings;
    }
  },

  async saveSettings(settingsData: any) {
    if (isMongoConfigured()) {
      await connectToDatabase();
      return Settings.findOneAndUpdate(
        { key: "site_settings" },
        { $set: settingsData },
        { new: true, upsert: true }
      );
    } else {
      const db = await readFallbackDb();
      db.settings = { ...db.settings, ...settingsData, updatedAt: new Date().toISOString() };
      writeFallbackDb(db);
      return db.settings;
    }
  }
};
