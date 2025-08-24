# Redux Toolkit + TypeScript Todo Uygulaması

Modern web teknolojileri kullanılarak geliştirilmiş, tam özellikli todo uygulaması.

## 🚀 Özellikler

- ✅ **Todo Ekleme**: Yeni görevler oluşturma
- ✏️ **Inline Düzenleme**: Görevleri yerinde düzenleme
- ❌ **Todo Silme**: İstenmeyen görevleri kaldırma
- 💾 **State Yönetimi**: Redux Toolkit ile merkezi veri yönetimi
- 🔒 **Tip Güvenliği**: TypeScript ile tam tip koruması

## 🛠️ Teknolojiler

- **React 18** - Modern React hooks
- **TypeScript** - Tip güvenliği ve geliştirici deneyimi
- **Redux Toolkit** - Basitleştirilmiş Redux state yönetimi
- **React Icons** - Modern ikon kütüphanesi
- **Vite** - Hızlı geliştirme ortamı

## 📦 Kurulum

```bash
# Repository'yi klonlayın
git clone https://github.com/emreolmez26/typescript-todo-app.git

# Proje dizinine gidin
cd typescript-todo-app

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

## 🎯 Kullanım

1. **Todo Ekleme**: Üst kısımdaki input alanına görevinizi yazın ve Enter'a basın
2. **Todo Düzenleme**: Herhangi bir görevin yanındaki ✏️ ikonuna tıklayın
3. **Todo Silme**: Görevin yanındaki ❌ ikonuna tıklayın
4. **Düzenlemeyi Kaydetme**: Düzenleme modundayken ✅ ikonuna tıklayın

## 📁 Proje Yapısı

```
src/
├── components/
│   ├── Todo.tsx          # Tekil todo bileşeni
│   └── TodoCreate.tsx    # Todo oluşturma bileşeni
├── redux/
│   └── todoSlice.tsx     # Redux Toolkit slice
├── types/
│   └── Types.ts          # TypeScript tip tanımları
├── App.tsx               # Ana uygulama bileşeni
└── main.tsx              # Uygulama giriş noktası
```

## 🔧 Redux Store Yapısı

```typescript
interface TodoInitialState {
    todos: Todo[]
}

interface Todo {
    id: number
    content: string
}
```

## 🎨 Bileşenler

### Todo Component
- Inline düzenleme özelliği
- Silme ve güncelleme işlemleri
- React Icons ile modern UI

### TodoCreate Component
- Yeni todo oluşturma formu
- Form validasyonu
- Redux dispatch entegrasyonu

## 🔄 Redux Actions

- `createTodo` - Yeni todo oluşturur
- `removeTodo` - Todo'yu siler
- `updateTodo` - Todo içeriğini günceller

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add some amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 👨‍💻 Geliştirici

**Emre Ölmez** - [GitHub](https://github.com/emreolmez26)

---

⭐ Bu projeyi beğendiyseniz star vermeyi unutmayın!
