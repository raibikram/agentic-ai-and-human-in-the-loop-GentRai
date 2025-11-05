[
  {
    id: "20ecac4ede25a56efc33ddd5791a20d5",
    value: {
      actionRequests: [
        {
          name: "refund",
          args: { emails: ["john.doe@example.com", "mike.chen@example.com"] },
          description:
            'Refund  pending approval\n\nTool: refund\nArgs: {\n  "emails": [\n    "john.doe@example.com",\n    "mike.chen@example.com"\n  ]\n}',
        },
      ],
      reviewConfigs: [
        {
          actionName: "refund",
          allowedDecisions: ["approve", "edit", "reject"],
        },
      ],
    },
  },
];

