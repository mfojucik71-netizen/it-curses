// Konfiguracja Supabase
const SUPABASE_URL = 'https://TWOJ-PROJEKT.supabase.co';
const SUPABASE_KEY = 'TWOJ-ANON-KEY';
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Funkcja pobierająca zamówienia z bazy danych
async function fetchOrders() {
    const orderListContainer = document.getElementById('orderList');
    
    const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        orderListContainer.innerHTML = '<p class="text-red-400">Błąd połączenia z bazą.</p>';
        return;
    }

    if (data.length === 0) {
        orderListContainer.innerHTML = '<p class="text-slate-500 italic">Brak zakupionych kursów.</p>';
        return;
    }

    orderListContainer.innerHTML = data.map(order => `
        <div class="bg-slate-800 p-4 rounded-lg flex justify-between items-center border-l-4 border-blue-500">
            <span>${order.course_name}</span>
            <span class="text-xs text-slate-500">${new Date(order.created_at).toLocaleString()}</span>
        </div>
    `).join('');
}

// Funkcja zakupu (zapis do bazy)
async function buyCourse(name) {
    const { error } = await supabase
        .from('orders')
        .insert([{ course_name: name }]);

    if (error) {
        alert("Wystąpił błąd przy zakupie!");
    } else {
        alert(`Gratulacje! Wykupiłeś kurs: ${name}`);
        fetchOrders(); // Odśwież listę po zakupie
    }
}

// Inicjalizacja przy starcie
document.addEventListener('DOMContentLoaded', fetchOrders);