let title = document.getElementById("title");
let artistElement = document.getElementById("artist");
let submit = document.getElementById("submitBtn");
let songTable = document.getElementById("songTable");
let search = document.getElementById("search");

let songList = [
    {id:1, name: "Điều anh biết", artist: "Chi Dân"},
    {id:2, name: "Nơi này có anh", artist: "Sơn Tùng MTP"},
    {id:3, name: "Day dứt nỗi đau", artist: "Mr Siro"},

];

//render danh sach
const renderSongList = (list = songList) => {
    let html = "";
    list.forEach((element , index) => {
        html += `
            <tr>
                <td>${element.id}</td>
                <td>${element.name}</td>
                <td>${element.artist}</td>
                <td>
                    <button onclick="handleEdit(${index})">Sửa</button>
                    <button onclick="hanleDelete(${index})">Xóa</button>
                </td>
            </tr>
        `;
    });
    songTable.innerHTML = html;
}

//Them

let editIndex = -1;
submit.addEventListener("click", () => {

    if(editIndex !== -1){
        songList[editIndex].name = title.value;
        songList[editIndex].artist = artistElement.value;

        submit.textContent = "Thêm";

        editIndex = -1;
    }else{
        let name = title.value;
        let artist = artistElement.value;

        if(name.trim() === "" || !name){
            Swal.fire({
                icon: "error",
                title: "Tên bài hát nhập không hợp lệ!",
                text: "Something went wrong!",
                footer: "<a href=\"#\">Why do I have this issue?</a>"
            });
            return;
        }

        if(artist.trim() === "" || !artist){
            Swal.fire({
                icon: "error",
                title: "Ca Sĩ nhập không hợp lệ!",
                text: "Something went wrong!",
                footer: "<a href=\"#\">Why do I have this issue?</a>"
            });
            return;
        }

        let newElement = {
            id: songList.length + 1,
            name,
            artist,
        }
        songList.push(newElement);

        localStorage.setItem("songList", JSON.stringify(songList));
    }

    renderSongList();

    title.value = "";
    artistElement.value = "";
});

//Xoa
let hanleDelete = (index) => {
    Swal.fire({
        title: "Bạn có chắc chắn muỗn Xóa?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
    if (result.isConfirmed) {
        
        songList.splice(index, 1);

        localStorage.setItem("songList", JSON.stringify(songList));

        renderSongList();

        Swal.fire({
        title: "Deleted!",
        text: "Your Element has been deleted.",
        icon: "success"
    });
    }
    });
}

//Sửa
let handleEdit = (index) => {
    title.value = songList[index].name;
    artistElement.value = songList[index].artist;

    editIndex = index;

    submit.textContent = "Lưu";
    
}

//Tim kiem
search.addEventListener("input" , () => {
    let searchIndex = search.value;
    if(searchIndex.trim() === "" || !search){
        renderSongList();
        return;  
    }

    let result = songList.filter((element) => {
        return element.name.toLowerCase().includes(searchIndex.toLowerCase());
    });

    renderSongList(result);
})

renderSongList();

//bị lỗi trùng ID