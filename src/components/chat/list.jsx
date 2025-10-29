import {
  collection,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import {useEffect, useRef, useState} from "react";
import {auth, db} from "../../firebase";
import Message from "./message";
import Arrow from "./arrow";

const List = ({room}) => {
  const [messages, setMessages] = useState([]);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  const audioRef = useRef(new Audio("/notify.mp3"));
  const prevMessagesLength = useRef(0);
  const lastMessageRef = useRef(null);

  // veritabanından mesajları al
  useEffect(() => {
    // abone olunacak koleksiyonun referansını al
    const collectionRef = collection(db, "messages");

    // Kullanıcının bulunduğu odadaki mesajları filtrele ve tarihe göre sırala
    const q = query(
      collectionRef,
      where("room", "==", room),
      orderBy("createdAt", "asc")
    );

    // messages koleksiyonuna abone olmak (değişiklikleri anlık olarak almak için)
    const unsub = onSnapshot(q, (snapshot) => {
      // mesajları state aktarılana kadar tutulduğu dizi
      const temp = [];

      // her belgenin içerisindeki datya erişip diziye aktarır
      snapshot.forEach((doc) => temp.push(doc.data()));

      // mesaj verisini state'e aktarır
      setMessages(temp);
    });

    // Kullanıcı sayfadan ayrılınca abonelik durur
    return () => unsub();
  }, []);

  useEffect(() => {
    if (messages.length > 1) {
      // son mesaja eriş
      const lastMsg = messages.at(-1);

      // Kullanıcı üst taraftayken mesaj gelirse
      if (messages.length > prevMessagesLength.current && !isAtBottom) {
        // atılan son mesaj farklı bir kullanıcı tarafından atıldıysa
        if (lastMsg.author.id !== aggregateQuerySnapshotEqual.currentUser.uid) {
          setUnreadCount((prev) => prev + 1);
        }
      }

      // toplam mesaj sayısını mesaja aktar
      prevMessagesLength.current = messages.length;

      // eğer son mesajı aktif kullanıcı attıysa son mesaja odaklan
      if (lastMsg.author.id === auth.currentUser.uid) {
        scrollToBottom();
      } else if (isAtBottom) {
        // eğer son mesajı başka biri attıysa ve en alttaysam son mesaja odaklan
        scrollToBottom();
      }
      playSound();
    }
  }, [messages]);

  const handleScroll = (e) => {
    // clientHeight: container'ın kullanıcı ekranındaki yüksekli verir.
    // scrollTop: kullanıcı yukarıdan itibaren kaç px kaydırdı verisini verir.
    // scrollHeight: tüm içeriğin yüksekliği(gizli kısımlar dahil)
    const {scrollTop, clientHeight, scrollHeight} = e.target;

    // kullanıcı sayfanın en altından 150px üstünde mi
    setIsAtBottom(scrollTop + clientHeight >= scrollHeight - 150);
  };

  // En altta kaydır
  const scrollToBottom = () => {
    lastMessageRef.current.scrollIntoView();
    setUnreadCount(0);
  };

  // Bildirim sesi
  const playSound = () => {
    audioRef.current.currentTime = 0;
    audioRef.current.play();
  };

  return (
    <main
      onScroll={handleScroll}
      className="flex-1 p-3 flex flex-col gap-3 w-full overflow-y-auto overflow-x-hidden relative"
    >
      {messages?.length < 1 ? (
        <div className="h-full grid place-items-center text-zinc-400">
          <p>Sohbette ilk mesajı gönderin</p>
        </div>
      ) : (
        messages?.map((i, key) => <Message item={i} key={key} />)
      )}

      <div ref={lastMessageRef} />

      <Arrow
        isAtBottom={isAtBottom}
        scrollToBottom={scrollToBottom}
        unreadCount={unreadCount}
      />
    </main>
  );
};

export default List;
