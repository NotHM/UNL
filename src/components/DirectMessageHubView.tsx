import React, { useState } from 'react';
import { HubChannelItem } from '../data/unlStoreData';
import { phononSpeechEngine } from '../services/phononEngine';
import {
  computePasswordHash,
  createStegoEncryptedPhotoPackage,
  StegoDirectMessageItem
} from '../services/stegoCryptoEngine';
import { translateWithFullAccuracy } from '../services/translationEngine';

interface DirectMessageHubViewProps {
  hubChannels: HubChannelItem[];
  srcLang: string;
  tgtLang: string;
  onSendChatMessage: (channelId: string, msgText: string) => void;
  onOpenPartnerMap: () => void;
  onOpenAddContact: () => void;
  onShowToast: (msg: string) => void;
}

const INITIAL_DM_THREADS: StegoDirectMessageItem[] = [
  {
    id: 'dm_init_1',
    channelId: 'ch_1',
    senderHandle: '@maria_escobar',
    senderName: 'María Escobar',
    recipientHandle: '@brett_mcmurdy',
    timestamp: '20:14',
    type: 'text',
    text: '¡Hola! ¿Cómo estás? Te envié una foto encriptada con contraseña.',
    translatedText: 'Hello, how are you? I sent you a password-encrypted stego photo.',
    phoneticString: '/OH-lah! KOH-moh ehs-TAHS/'
  },
  (() => {
    const pkg = createStegoEncryptedPhotoPackage({
      coverPreset: 'andalusia_plaza',
      secretCaption: 'Meet at Plaza de la Constitución Gate 4 · Access Code: 7749-UNL',
      password: 'unl',
      senderHandle: '@maria_escobar'
    });
    return {
      id: 'dm_init_stego_1',
      channelId: 'ch_1',
      senderHandle: '@maria_escobar',
      senderName: 'María Escobar',
      recipientHandle: '@brett_mcmurdy',
      timestamp: '20:15',
      type: 'stego_image' as const,
      stegoPackage: {
        ...pkg,
        passwordHint: 'Default demo password: "unl"',
        isDecryptedByPeer: false,
        failedAttempts: 0
      }
    };
  })()
];

export const DirectMessageHubView: React.FC<DirectMessageHubViewProps> = ({
  hubChannels,
  srcLang,
  tgtLang,
  onSendChatMessage,
  onOpenPartnerMap,
  onOpenAddContact,
  onShowToast
}) => {
  const [selectedChannelId, setSelectedChannelId] = useState<string>(
    hubChannels[0]?.id || 'ch_1'
  );
  const [dmMessages, setDmMessages] = useState<StegoDirectMessageItem[]>(INITIAL_DM_THREADS);
  const [textInput, setTextInput] = useState<string>('');

  // Steganographic Photo Composer State (inside Direct Messages)
  const [showStegoComposer, setShowStegoComposer] = useState<boolean>(false);
  const [coverPreset, setCoverPreset] = useState<
    'andalusia_plaza' | 'alpine_relay' | 'harbor_blueprint' | 'custom_upload'
  >('andalusia_plaza');
  const [customUploadUrl, setCustomUploadUrl] = useState<string>('');
  const [secretCaption, setSecretCaption] = useState<string>(
    'Confidential Mesh Relay Coordinates: 37.3891° N, 5.9845° W · Key: 9042'
  );
  const [encryptPassword, setEncryptPassword] = useState<string>('unl');

  // Password inputs per message ID for decrypting stego photos
  const [decryptInputs, setDecryptInputs] = useState<Record<string, string>>({
    dm_init_stego_1: 'unl'
  });

  // Live sender notification log when a peer decrypts an image
  const [decryptionAlerts, setDecryptionAlerts] = useState<
    Array<{ id: string; peerHandle: string; coverTitle: string; time: string }>
  >([]);

  const activeChannel =
    hubChannels.find((c) => c.id === selectedChannelId) || hubChannels[0];

  const channelMessages = dmMessages.filter(
    (m) => m.channelId === activeChannel.id || activeChannel.id === 'ch_1'
  );

  const handleSendTextDm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim()) return;
    const res = translateWithFullAccuracy(textInput.trim(), srcLang, tgtLang);
    const newMsg: StegoDirectMessageItem = {
      id: `dm_${Date.now()}`,
      channelId: activeChannel.id,
      senderHandle: '@brett_mcmurdy',
      senderName: 'You (Brett McMurdy)',
      recipientHandle: activeChannel.handleOrTag,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text',
      text: textInput.trim(),
      translatedText: res.translatedText,
      phoneticString: res.tgtPhonetics.phoneticString
    };
    setDmMessages((prev) => [...prev, newMsg]);
    onSendChatMessage(activeChannel.id, textInput.trim());
    setTextInput('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomUploadUrl(reader.result);
        setCoverPreset('custom_upload');
        onShowToast('📷 Loaded custom carrier image for LSB steganographic encryption.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSendStegoPhoto = () => {
    if (!encryptPassword.trim()) {
      onShowToast('⚠️ Please set a password to encrypt the steganographic photo.');
      return;
    }
    const pkg = createStegoEncryptedPhotoPackage({
      coverPreset,
      customImageDataUrl: coverPreset === 'custom_upload' ? customUploadUrl : undefined,
      secretCaption: secretCaption.trim() || 'Hidden Steganographic Payload',
      password: encryptPassword.trim(),
      senderHandle: '@brett_mcmurdy'
    });

    const msgId = `dm_stego_${Date.now()}`;
    const newMsg: StegoDirectMessageItem = {
      id: msgId,
      channelId: activeChannel.id,
      senderHandle: '@brett_mcmurdy',
      senderName: 'You (Brett McMurdy)',
      recipientHandle: activeChannel.handleOrTag,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'stego_image',
      stegoPackage: {
        ...pkg,
        passwordHint: `Password set by sender (${encryptPassword.trim().length} chars)`,
        isDecryptedByPeer: false,
        failedAttempts: 0
      }
    };

    setDmMessages((prev) => [...prev, newMsg]);
    setDecryptInputs((prev) => ({ ...prev, [msgId]: encryptPassword.trim() }));
    setShowStegoComposer(false);
    onShowToast(
      `🔒 Encrypted Stego-Photo sent to ${activeChannel.name} (${activeChannel.handleOrTag})!`
    );
  };

  const handleAttemptDecryptStego = (msg: StegoDirectMessageItem) => {
    if (!msg.stegoPackage) return;
    const enteredPwd = (decryptInputs[msg.id] || '').trim();
    const enteredHash = computePasswordHash(enteredPwd);

    if (enteredHash !== msg.stegoPackage.passwordHash) {
      setDmMessages((prev) =>
        prev.map((item) =>
          item.id === msg.id && item.stegoPackage
            ? {
                ...item,
                stegoPackage: {
                  ...item.stegoPackage,
                  failedAttempts: item.stegoPackage.failedAttempts + 1
                }
              }
            : item
        )
      );
      onShowToast('❌ Incorrect password! Steganographic LSB payload remains locked.');
      return;
    }

    const nowTime = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    const decryptorHandle =
      msg.senderHandle === '@brett_mcmurdy' ? activeChannel.handleOrTag : '@brett_mcmurdy';

    // 1. Mark image as decrypted & revealed
    const receiptMsg: StegoDirectMessageItem = {
      id: `dm_receipt_${Date.now()}`,
      channelId: msg.channelId,
      senderHandle: decryptorHandle,
      senderName: 'Mesh Security Receipt',
      recipientHandle: msg.senderHandle,
      timestamp: nowTime,
      type: 'decryption_receipt',
      text: `🔔 Decryption Notification: ${decryptorHandle} entered the valid password and decrypted "${msg.stegoPackage.coverTitle}" Sent by ${msg.senderHandle} at ${nowTime}.`
    };

    setDmMessages((prev) => [
      ...prev.map((item) =>
        item.id === msg.id && item.stegoPackage
          ? {
              ...item,
              stegoPackage: {
                ...item.stegoPackage,
                isDecryptedByPeer: true,
                decryptedAt: nowTime,
                decryptedByHandle: decryptorHandle
              }
            }
          : item
      ),
      receiptMsg
    ]);

    setDecryptionAlerts((prev) => [
      {
        id: `alert_${Date.now()}`,
        peerHandle: decryptorHandle,
        coverTitle: msg.stegoPackage!.coverTitle,
        time: nowTime
      },
      ...prev
    ]);

    onShowToast(
      `🔓 Image decrypted & revealed! Sender (${msg.senderHandle}) has been notified via Mesh Receipt.`
    );
  };

  return (
    <section className="space-y-5">
      {/* Live Sender Decryption Notification Banner */}
      {decryptionAlerts.length > 0 && (
        <div
          data-testid="stego-decryption-notification-banner"
          className="p-4 rounded-2xl bg-emerald-950 text-emerald-100 border border-emerald-500/50 flex flex-wrap items-center justify-between gap-3 shadow-md"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-300 text-sm">
              🔔
            </span>
            <div className="text-xs">
              <div className="font-extrabold text-emerald-300">
                Real-Time Steganographic Decryption Notification
              </div>
              <p className="text-emerald-100/90 mt-0.5">
                <strong>{decryptionAlerts[0].peerHandle}</strong> unlocked and revealed{' '}
                <strong>&ldquo;{decryptionAlerts[0].coverTitle}&rdquo;</strong> at{' '}
                <span className="font-mono">{decryptionAlerts[0].time}</span>.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDecryptionAlerts([])}
            className="text-xs font-bold text-emerald-300 hover:text-white"
          >
            Dismiss ✕
          </button>
        </div>
      )}

      <div className="cupertino-card p-6 space-y-5">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              P2P Direct Messages &amp; Password-Encrypted Steganographic Photos
            </span>
            <h2 className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white mt-0.5">
              Direct Messages · {activeChannel.name} ({activeChannel.handleOrTag})
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowStegoComposer((s) => !s)}
              data-testid="open-stego-dm-composer-btn"
              className={`px-4 py-2 rounded-full font-bold text-xs flex items-center gap-1.5 transition ${
                showStegoComposer
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
              }`}
            >
              <i className="fa-solid fa-lock text-[11px]"></i>
              <span>
                {showStegoComposer ? 'Close Stego Photo Lab' : 'Attach Encrypted Stego-Photo'}
              </span>
            </button>
            <button
              type="button"
              onClick={onOpenPartnerMap}
              className="px-3.5 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold"
            >
              📍 Partner Map
            </button>
            <button
              type="button"
              onClick={onOpenAddContact}
              className="px-3.5 py-2 rounded-full bg-blue-600 text-white text-xs font-bold"
            >
              + Refer Friend (+50 🪙)
            </button>
          </div>
        </div>

        {/* Channel Switcher Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {hubChannels.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setSelectedChannelId(ch.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition flex items-center gap-2 ${
                ch.id === activeChannel.id
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  ch.online ? 'bg-emerald-400' : 'bg-slate-400'
                }`}
              />
              <span>{ch.name}</span>
              <span className="text-[10px] opacity-75 font-mono">{ch.langPair}</span>
            </button>
          ))}
        </div>

        {/* ==================== INLINE STEGANOGRAPHIC PHOTO ENCRYPTION COMPOSER ==================== */}
        {showStegoComposer && (
          <div className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-700 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                  LSB Pixel Steganography · Direct Message Attachment
                </span>
                <h3 className="text-sm font-extrabold mt-0.5">
                  Encrypt Secret Image Payload with Password &amp; Read Receipt
                </h3>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                Notifies you immediately when peer decrypts
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-300 block">
                  1. Cover Carrier Photo
                </label>
                <select
                  value={coverPreset}
                  onChange={(e) =>
                    setCoverPreset(
                      e.target.value as
                        | 'andalusia_plaza'
                        | 'alpine_relay'
                        | 'harbor_blueprint'
                        | 'custom_upload'
                    )
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white font-semibold"
                >
                  <option value="andalusia_plaza">Sevilla Plaza Postcard</option>
                  <option value="alpine_relay">Alpine LoRa Relay Tower</option>
                  <option value="harbor_blueprint">Mediterranean Harbor Sunset</option>
                  <option value="custom_upload">Upload Custom Carrier Image...</option>
                </select>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="text-[10px] text-slate-400 mt-1 block w-full"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-300 block">
                  2. Hidden Secret Message / Coordinates
                </label>
                <input
                  type="text"
                  value={secretCaption}
                  onChange={(e) => setSecretCaption(e.target.value)}
                  placeholder="Secret payload embedded in RGBA LSB..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-amber-300 block">
                  3. Decryption Password
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={encryptPassword}
                    onChange={(e) => setEncryptPassword(e.target.value)}
                    placeholder="Set password..."
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-800 border border-amber-500/50 text-amber-300 font-mono font-bold"
                  />
                  <button
                    type="button"
                    onClick={handleSendStegoPhoto}
                    data-testid="send-stego-photo-btn"
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold whitespace-nowrap"
                  >
                    Encrypt &amp; Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== DIRECT MESSAGE THREAD FEED ==================== */}
        <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
          {channelMessages.map((msg) => {
            if (msg.type === 'decryption_receipt') {
              return (
                <div
                  key={msg.id}
                  data-testid="dm-decryption-receipt-item"
                  className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 flex items-center justify-between gap-2 text-xs text-emerald-900 dark:text-emerald-200 font-semibold"
                >
                  <span>{msg.text}</span>
                  <span className="font-mono text-[10px] shrink-0">{msg.timestamp}</span>
                </div>
              );
            }

            if (msg.type === 'stego_image' && msg.stegoPackage) {
              const pkg = msg.stegoPackage;
              return (
                <div
                  key={msg.id}
                  className="p-4 rounded-2xl bg-slate-900 text-white border border-slate-700 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 font-mono font-bold text-[10px]">
                        {pkg.isDecryptedByPeer ? '🔓 DECRYPTED STEGO PHOTO' : '🔒 ENCRYPTED STEGO PHOTO'}
                      </span>
                      <span className="font-bold">{msg.senderName}</span>
                      <span className="font-mono text-slate-400">{msg.senderHandle}</span>
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      {msg.timestamp} · {pkg.encryptedHexPreview}
                    </span>
                  </div>

                  {/* Carrier or Revealed Image */}
                  {(() => {
                    const activeImgSrc = (
                      pkg.isDecryptedByPeer ? pkg.revealedDataUrl : pkg.coverDataUrl
                    )?.trim();
                    if (!activeImgSrc) return null;
                    return (
                      <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
                        <img
                          src={activeImgSrc}
                          alt={pkg.coverTitle}
                          className="w-full max-h-60 object-cover"
                        />
                      </div>
                    );
                  })()}

                  {/* Password Decryption Controls or Revealed Secret Banner */}
                  {!pkg.isDecryptedByPeer ? (
                    <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="space-y-0.5">
                        <div className="font-bold text-amber-300">
                          🔒 Password Required to Reveal Hidden Image &amp; Payload
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {pkg.passwordHint || 'Enter sender password'} · Decrypting notifies{' '}
                          <span className="font-mono text-white">{msg.senderHandle}</span>
                          {pkg.failedAttempts > 0 && (
                            <span className="text-rose-400 ml-2 font-bold">
                              ({pkg.failedAttempts} failed attempt{pkg.failedAttempts > 1 ? 's' : ''})
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="password"
                          value={decryptInputs[msg.id] ?? ''}
                          onChange={(e) =>
                            setDecryptInputs((prev) => ({
                              ...prev,
                              [msg.id]: e.target.value
                            }))
                          }
                          placeholder="Enter password..."
                          aria-label="Steganographic Decryption Password"
                          className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-600 text-white font-mono text-xs w-36"
                        />
                        <button
                          type="button"
                          onClick={() => handleAttemptDecryptStego(msg)}
                          data-testid={`decrypt-stego-btn-${msg.id}`}
                          className="px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition"
                        >
                          🔓 Decrypt &amp; Reveal
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-500/50 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="space-y-1">
                        <div className="font-extrabold text-emerald-300">
                          ✓ Decrypted Secret Payload: &ldquo;{pkg.secretCaption}&rdquo;
                        </div>
                        <div className="text-[11px] text-emerald-200/80 font-mono">
                          Sender ({msg.senderHandle}) notified of decryption by {pkg.decryptedByHandle} at{' '}
                          {pkg.decryptedAt}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          phononSpeechEngine.speakPhrase(pkg.secretCaption, 'EN', {
                            ttsMode: 'phonon',
                            personaId: 'elena'
                          })
                        }
                        className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
                      >
                        🔊 Speak Payload
                      </button>
                    </div>
                  )}
                </div>
              );
            }

            // Standard Text Message
            return (
              <div
                key={msg.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {msg.senderName}
                    </span>
                    <span className="font-mono text-slate-400">{msg.senderHandle}</span>
                    <span className="font-mono text-[10px] text-slate-400">· {msg.timestamp}</span>
                  </div>
                  <p className="text-slate-800 dark:text-slate-100 font-semibold text-sm">
                    {msg.text}
                  </p>
                  {msg.translatedText && (
                    <p className="text-blue-600 dark:text-blue-400 font-bold">
                      → {msg.translatedText}{' '}
                      <span className="font-mono text-[11px] text-slate-500 ml-1">
                        {msg.phoneticString}
                      </span>
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    phononSpeechEngine.speakPhrase(
                      msg.translatedText || msg.text || '',
                      tgtLang,
                      { ttsMode: 'phonon', personaId: 'elena' }
                    )
                  }
                  className="px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-bold text-xs"
                >
                  🔊 Listen
                </button>
              </div>
            );
          })}
        </div>

        {/* Message Input Bar */}
        <form onSubmit={handleSendTextDm} className="flex flex-wrap items-center gap-2 pt-2">
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder={`Write a direct message to ${activeChannel.name} (auto-translates + phonetics)...`}
            className="flex-1 min-w-[220px] px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="button"
            onClick={() => setShowStegoComposer((s) => !s)}
            className="px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center gap-1.5 transition"
            title="Encrypt & Attach Steganographic Photo"
          >
            <i className="fa-solid fa-camera-rotate"></i>
            <span className="hidden sm:inline">Stego Photo</span>
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition"
          >
            Send DM
          </button>
        </form>
      </div>
    </section>
  );
};
