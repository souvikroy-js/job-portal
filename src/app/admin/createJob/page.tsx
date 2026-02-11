import CreateJobForm from "@/components/Forms/CreateJobForm";
import { Card, CardContent, CardHeader } from "@/components/shadcnui/card";

const page = () => {
  return (
    <section className="grid h-[85dvh] place-items-center">
      <Card className="container sm:w-lg">
        <CardHeader className="text-center text-2xl font-semibold">
          Create Job
        </CardHeader>

        <CardContent>
          <CreateJobForm />
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
