import { ref, computed } from "vue";
import { defineStore } from "pinia";

export const useMemberStore = defineStore(
  "member",
  () => {
    //state
    const members = ref([]);
    //action
    const member = ref({});

    const count = computed(() => {
      return members.value.length;
    });

    // 전체 회원정보
    const fineMemberList = async () => {
      let list = await fetch(`/fallback/users`)
        .then((resp) => resp.json())
        .catch((err) => console.log(err));
      members.value = list;
      // counterStore.count = members.value.length;
    };
    // 지정회원 상세정보
    const fineMemberById = async (id) => {
      let info = await fetch(`/fallback/users/${id}`)
        .then((res) => res.json())
        .catch((err) => console.log(err));
      member.value = info;
    };
    // 서버에 화원정보 등록
    const createMember = async (memberInfo) => {
      let info = await fetch(`/fallback/users`, {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(memberInfo),
      })
        .then((resp) => resp.json())
        .catch((err) => console.log(err));
      return info.id;
    };

    return {
      members,
      member,
      count,
      fineMemberList,
      fineMemberById,
      createMember,
    };
  },
  {
    persist: true, // 상태 자동 저장 활성화
  },
);
