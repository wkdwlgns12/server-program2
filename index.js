const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let boards2 = [
    {
        id: 1,
        displayId: 1,
        subject: "subject-1",
        desc: "desc-1",
        createdAt: "2025-08-01",
        status: "draft",
        likes: 0
    },
    {
        id: 2,
        displayId: 2,
        subject: "subject-2",
        desc: "desc-2",
        createdAt: "2025-08-01",
        status: "published",
        likes: 3
    },
    {
        id: 3,
        displayId: 3,
        subject: "subject-3",
        desc: "desc-3",
        createdAt: "2025-08-01",
        status: "archived",
        likes: 1
    }
];
let initId = 4;

// 게시글 생성
app.post("/boards2", (req, res) => {
    try {
        const newBoard = {
            id: initId++,
            displayId: boards.length + 1,
            title: req.body.title,
            content: req.body.content,
            createdAt: new Date().toISOString()
        }
        boards.push(newBoard)

        res.status(201).json({ message: "게시글 생성 완료", boards })
    } catch (error) {
        console.error("게시글 생성중 오류", error)
        res.status(500).json({ message: "서버 오류" })
    }
})

// 게시글 전체 조회
app.get("/boards2", (req, res) => {
    try {

        res.status(201).json({ message: "게시글 생성 완료", boards })
    } catch (error) {
        console.error("게시글 생성중 오류", error)
        res.status(500).json({ message: "서버 오류" })
    }
})

// 게시글 단일 조회
app.get("/boards2/:id", (req, res) => {
    try {
        const boardId = Number(req.params.id);
        const index = boards2.findIndex(b => b.id === boardId);
        if (index === -1) return res.status(404).json({ message: "게시글 없음" });

        res.status(200).json({ message: "게시글 조회 완료", board: boards2[index] });
    } catch (error) {
        console.error("조회 오류", error);
        res.status(500).json({ message: "서버 오류" });
    }
});

// 게시글 수정
app.put("/boards2/:id", (req, res) => {
    try {
        const boardId = Number(req.params.id)
        const index = boards2.findIndex(b => b.id === boardId)
        if (index === -1) {
            res.status(404).json({ message: "게시글 수정 중 오류" })
        }
        const updateBoard = req.body

        boards2[index]={
            ...boards2[index],
            ...updateBoard
        }

        res.status(200).json({ message: "게시글1개 수정 완료", board: boards2[index] })
    } catch (error) {
        console.error("게시글 1개 수정 중 오류", error)
        res.status(500).json({ message: "서버 오류" })
    }
})

// 게시글 삭제
app.delete("/boards2/:id", (req, res) => {
    try {
        const boardId = Number(req.params.id)
        const index = boards2.findIndex(b => b.id === boardId)
        if (index === -1) {
            res.status(404).json({ message: "게시글 삭제 중 오류" })
        }

        boards2.splice(index,1)
        res.status(200).json({ message: "게시글1개 삭제 완료", boards2})
    } catch (error) {
        console.error("게시글 1개 삭제 중 오류", error)
        res.status(500).json({ message: "서버 오류" })
    }
})

// 제목만 수정
app.patch("/boards2/:id/subject", (req, res) => {
    try {
        const boardId = Number(req.params.id);
        const index = boards2.findIndex(b => b.id === boardId);
        if (index === -1) return res.status(404).json({ message: "게시글 없음" });

        const { subject } = req.body;
        if (typeof subject !== 'string' || subject.trim() === "") {
            return res.status(400).json({ message: "subject는 비어있지 않은 문자열이어야 합니다." });
        }

        boards2[index] = { ...boards2[index], subject: subject.trim() };
        res.status(200).json({ message: "제목 수정 완료", board: boards2[index] });
    } catch (error) {
        console.error("제목 수정 오류", error);
        res.status(500).json({ message: "서버 오류" });
    }
});

// 설명만 수정
app.patch("/boards2/:id/desc", (req, res) => {
    try {
        const boardId = Number(req.params.id);
        const index = boards2.findIndex(b => b.id === boardId);
        if (index === -1) return res.status(404).json({ message: "게시글 없음" });

        const { desc } = req.body;
        if (typeof desc !== 'string' || desc.trim() === "") {
            return res.status(400).json({ message: "desc는 비어있지 않은 문자열이어야 합니다." });
        }

        boards2[index] = { ...boards2[index], desc: desc.trim() };
        res.status(200).json({ message: "설명 수정 완료", board: boards2[index] });
    } catch (error) {
        console.error("설명 수정 오류", error);
        res.status(500).json({ message: "서버 오류" });
    }
});

// status만 수정 (유효성 검사 포함)
app.patch("/boards2/:id/status", (req, res) => {
    try {
        const boardId = Number(req.params.id);
        const index = boards2.findIndex(b => b.id === boardId);
        if (index === -1) return res.status(404).json({ message: "게시글 없음" });

        const { status } = req.body;
        const ALLOWED = ["draft", "published", "archived"];
        if (!ALLOWED.includes(status)) {
            return res.status(400).json({
                message: `status는 ${ALLOWED.join(", ")} 중 하나여야 합니다.`
            });
        }

        boards2[index] = { ...boards2[index], status };
        res.status(200).json({ message: "상태(status) 수정 완료", board: boards2[index] });
    } catch (error) {
        console.error("상태 수정 오류", error);
        res.status(500).json({ message: "서버 오류" });
    }
});


app.get("/", (req, res) => {
    res.send("Hello World on port 3000");
});

app.listen(PORT, () => {
    console.log("Server is Running");
});
