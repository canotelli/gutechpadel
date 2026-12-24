// Speicher der App: Firebase, sobald config.js ausgefüllt ist, sonst nur dieses Gerät.
import {config, teamLogin} from "./config.js";

export async function openStore() {
  return config.projectId ? firebase() : local();
}

async function firebase() {
  const f = await import("./lib/firebase.js");
  const app = f.initializeApp(config), auth = f.getAuth(app);
  const fs = f.initializeFirestore(app, {localCache: f.persistentLocalCache({tabManager: f.persistentMultipleTabManager()})});
  const wrap = ref => ({id: ref.id, set: d => f.setDoc(ref, d), update: d => f.updateDoc(ref, d), delete: () => f.deleteDoc(ref)});
  return {
    shared: true,
    onUser: cb => f.onAuthStateChanged(auth, cb),
    login: pw => f.signInWithEmailAndPassword(auth, teamLogin, pw),
    logout: () => f.signOut(auth),
    db: {
      doc: path => wrap(f.doc(fs, path)),
      collection: name => ({
        doc: id => wrap(id ? f.doc(fs, name, id) : f.doc(f.collection(fs, name))),
        onSnapshot: (next, error) => f.onSnapshot(f.collection(fs, name), {includeMetadataChanges: true}, next, error)
      })
    }
  };
}

function local() {
  const KEY = "padel-data", subs = new Set();
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } };
  const change = fn => { const all = read(); fn(all); localStorage.setItem(KEY, JSON.stringify(all)); subs.forEach(s => s()) };
  addEventListener("storage", e => { if (e.key === KEY) subs.forEach(s => s()) });
  const doc = path => ({
    id: path.split("/")[1],
    set: async d => change(a => { a[path] = d }),
    update: async d => change(a => { a[path] = {...a[path], ...d} }),
    delete: async () => change(a => { delete a[path] })
  });
  return {
    shared: false,
    db: {
      doc,
      collection: name => ({
        doc: id => doc(name + "/" + (id || crypto.randomUUID())),
        onSnapshot: next => {
          const s = () => next({
            docs: Object.entries(read()).filter(([p]) => p.startsWith(name + "/")).map(([p, d]) => ({id: p.split("/")[1], data: () => d})),
            metadata: {fromCache: false}
          });
          subs.add(s); s(); return () => subs.delete(s);
        }
      })
    }
  };
}
